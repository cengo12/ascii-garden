const motion={
  butterflies:{speed:1.5,flutter:1.45,glide:.8,flapRate:1.35,grip:1.75,density:.85},
  koi:{speed:1.95,meander:1.5,tailBeat:1.35,grip:1.6,density:1.1},
  jellyfish:{speed:1.35,pulseRate:1.35,pulsePower:1.55,pulseGlow:1.4,tentacles:1.25,direction:77},
  dragonflies:{speed:1.45,hover:.65,cruising:.65,dart:2,wingbeat:1.25,grip:2,farBias:1.6,density:1.85},
  frogs:{speed:1.35,hop:1.8,leap:.85,height:1.3,density:1.15},
  cranes:{speed:1.8,wingbeat:1.3,glide:.65,foldFlap:true,grip:1.8,density:.65},
  crabs:{speed:1.5,burst:1.35,rest:.5,legSpeed:1.4,scare:1.2,grip:1.9,density:1.05}
}
const id=Fauna.ANIMAL_KEYS.includes(location.search.slice(1))?location.search.slice(1):'butterflies'
const animal=Fauna.ANIMALS[id]
const defaults={...animal.defaults,sway:.16,spread:.24,...motion[id]}
const key='garden:motion:'+id
const shared=Fauna.SHARED_CONTROLS
const groups=[
 ['Movement',shared.movement.filter(s=>['speed','density','size','sway','spread'].includes(s.key))],
 ...animal.controls,
 ['Course & depth',shared.movement.filter(s=>!['speed','density','size','sway','spread'].includes(s.key))],
 ['Appearance',shared.look]
]
const settings=document.querySelector('#settings')
const toggle=document.querySelector('#toggle')
const inputs=[]
let saved={}
try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
const tuning={...defaults}
for(const [title,specs] of groups){
 const section=document.createElement('section')
 const heading=document.createElement('h2')
 heading.textContent=title
 section.append(heading)
 for(const spec of specs){
  if(animal.hide?.includes(spec.key))continue
  const {key:name,min,max,step}=spec
  const label=document.createElement('label')
  const text=document.createElement('span')
  text.textContent=spec.label
  label.title=spec.hint
  const input=document.createElement('input')
  input.name=name
  input.setAttribute('aria-label',spec.label)
  const output=document.createElement('output')
  label.append(text,input)
  if(spec.toggle){
   input.type='checkbox'
   if(typeof saved[name]==='boolean')tuning[name]=saved[name]
  }else{
   Object.assign(input,{type:'range',min,max,step})
   label.append(output)
   if(Number.isFinite(saved[name])&&saved[name]>=min&&saved[name]<=max)tuning[name]=saved[name]
  }
  inputs.push({spec,input,output})
  section.append(label)
  input.oninput=()=>{
   engine.set(name,spec.toggle?input.checked:input.valueAsNumber)
   sync()
  }
  input.onchange=()=>{try{localStorage.setItem(key,JSON.stringify(engine.tuning))}catch{}}
  input.ondblclick=()=>{engine.set(name,defaults[name]);sync();input.onchange()}
 }
 settings.append(section)
}
// Leave count unpinned so the engine responds to the density slider and viewport.
const engine=new Fauna.AnimalEngine(document.querySelector('canvas'),{animal:id,theme:'dark',tuning})
function sync(){
 for(const {spec,input,output} of inputs){
  const value=engine.tuning[spec.key]
  if(spec.toggle)input.checked=value
  else{input.value=value;output.value=String(value)}
  input.disabled=!!engine.tuning[spec.disabledWhen]
 }
}
sync()
document.querySelector('#reset').onclick=()=>{
 for(const [name,value] of Object.entries(defaults))engine.set(name,value)
 try{localStorage.removeItem(key)}catch{}
 sync()
}
function show(open){
 settings.hidden=!open
 toggle.setAttribute('aria-expanded',String(open))
 toggle.lastChild.textContent=open?' Close':' Controls'
}
toggle.onclick=()=>show(settings.hidden)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!settings.hidden){e.preventDefault();show(false);toggle.focus()}
})
document.querySelector('canvas').addEventListener('pointerdown',()=>show(false))
