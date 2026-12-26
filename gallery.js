const $=s=>document.querySelector(s)
const heart='<svg viewBox="0 0 24 24"><path d="M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z"/></svg>'
const arrow='<svg viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>'
const sprig=`<pre aria-hidden="true">
      .:+:.             ✧
     +%@@@%+    .:.
  .:+%@@@@@%+..+%@%+.
  +@@@%***%@@@%@@%@@+
   :+%@###@%+  :+%+:
    +%@@%@@%+<span>    /
     :++ ++: \\  / .+%#
 .      +#%+. \\/+%@@+
         :+%@%\\/++:   .
              \\</span>   ✧
</pre>`
$('section').insertAdjacentHTML('beforeend',sprig+sprig)
const gh='https://github.com/'
const animals='butterflies koi jellyfish dragonflies frogs cranes crabs'.split(' ').map(id=>[id,id[0].toUpperCase()+id.slice(1),'Animals','animals.html?'+id,'DesignerStephen1',gh+'DesignerStephen1/ascii-animals'])
const flora=flowers.map(([id,title])=>[id,title,title.includes('Heart')?'Hearts':'Flowers',null,'Halil Çolak','https://halilcolak.com/en/kaynak-kodlar/'+id])
const pieces=[...flora,...animals,['bloom','Blooming Lilies','Flowers','index.html','chernobayv',gh+'chernobayv/asciiFlowers'],['lily','Lily Bouquet in Bloom','Flowers','lily.html','arimecoa',gh+'arimecoa/GIVEAWAY-ASCII/blob/main/lily_bouquet.html']]
const reels=[
 ['code-sakura','Code Sakura','Flowers'],
 ['particle-rose-bouquet','Particle Roses','Flowers'],
 ['floating-flower-garden','Floating Flower Garden','Flowers'],
 ['gypsophila-golden','Golden Gypsophila','Flowers'],
 ['love-heart-td','Love Heart','Hearts'],
 ['one-tree-four-seasons','One Tree, Four Seasons'],
 ['her-garden','Her Garden','Flowers'],
 ['i-miss-you-universe','I Miss You Universe'],
 ['love-words-flower','The Language of Love','Flowers'],
 ['christmas-tree-sentences','Christmas Tree of Words'],
 ['love-letter-portrait','Love Letter Portrait'],
 ['sorry-portrait','Sorry Portrait'],
 ['sorry-teddy','Sorry Teddy','Animals'],
 ['krishna-beats','Krishna']
]
for(const [id,title,category] of reels){
 const file=id==='her-garden'?'/index.html?q=low':['sorry-teddy','krishna-beats'].includes(id)?'.mp4':'.html'
 pieces.push([id,title,category||'Reels','reels/'+id+file,'Arpita Tech AI',gh+'hamzaghaffar029/creative-code-reels-main/tree/main/'+id])
}
const order=[7,18,3,27,0,10,25,28,20,26,19,29,2]
const all=[...order.map(i=>pieces[i]),...pieces.filter((_,i)=>!order.includes(i))]
let favorites=new Set(),filter='All',list,current
try{favorites=new Set(JSON.parse(localStorage.garden||'[]'))}catch{}
function render(){
 list=all.filter(([id,,cat,path])=>filter==='All'||cat===filter||filter==='Reels'&&path?.startsWith('reels/')||filter==='Saved'&&favorites.has(id))
 $('#saved').innerHTML=heart+' Favorites'+(favorites.size?' ('+favorites.size+')':'')
 $('#saved').setAttribute('aria-pressed',filter==='Saved')
 $('nav').innerHTML=['All','Flowers','Animals','Hearts','Reels'].map(k=>`<button aria-pressed="${filter===k}">${k}</button>`).join('')
 $('#total').textContent=list.length+' artwork'+(list.length===1?'':'s')
 $('#empty').hidden=!!list.length
 $('#grid').innerHTML=list.map(([id,title,,live])=>`<article><a href="#${id}"><div class="pic"><img alt="" loading="lazy" src="${live?'thumb/'+id+'.jpg':'art/'+id+'.webp'}"></div>${live?'<span class="live">● Live</span>':''}<div class="name">${title}${arrow}</div></a><button data-id="${id}" aria-label="Favorite ${title}" aria-pressed="${favorites.has(id)}">${heart}</button></article>`).join('')
}
$('nav').onclick=e=>{if(e.target.matches('button')){filter=e.target.textContent;render()}}
$('#saved').onclick=()=>{filter=filter==='Saved'?'All':'Saved';render()}
$('#grid').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const id=b.dataset.id
 if(favorites.has(id))favorites.delete(id);else favorites.add(id)
 try{localStorage.garden=JSON.stringify([...favorites])}catch{}
 render()
 $('#grid [data-id="'+id+'"]')?.focus({preventScroll:true})
}
const modal=$('dialog')
function route(){
 current=all.find(a=>a[0]===location.hash.slice(1))
 if(!current){modal.close();$('#stage').replaceChildren();document.title='ASCII Garden';return}
 const [id,title,,live,artist,url]=current
 document.title=title+' | ASCII Garden'
 $('strong').textContent=title
 $('#credit').textContent='By '+artist+' ↗'
 $('#credit').href=url
 $('#stage').innerHTML=live?.endsWith('.mp4')?`<video aria-label="${title}" src="art/${live}" autoplay muted playsinline controls></video>`:live?`<iframe title="${title}" src="art/${live}" allowfullscreen></iframe>`:`<canvas aria-label="${title}"></canvas>`
 if(!live) drawOpening($('#stage canvas'),id)
 if(!modal.open)modal.showModal()
}
function step(n){
 const pool=list.includes(current)?list:all
 history.replaceState(null,'','#'+pool[(pool.indexOf(current)+n+pool.length)%pool.length][0]);route()
}
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
$('#closeArt').onclick=()=>{history.replaceState(null,'',location.href.split('#')[0]);route()}
modal.oncancel=e=>{e.preventDefault();$('#closeArt').click()}
modal.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>$('#full').textContent=document.fullscreenElement?'Exit':'Expand'
$('#replay').onclick=route
window.onhashchange=route
render();route()

