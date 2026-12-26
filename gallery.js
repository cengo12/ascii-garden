const $=s=>document.querySelector(s)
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
const pieces=[...animals,
 ['curtain','Letter Curtain','Interactive','curtain.html','arimecoa',gh+'arimecoa/GIVEAWAY-letter-curtain'],
 ['bloom','Blooming Lilies','Flowers','index.html?v=3','chernobayv',gh+'chernobayv/asciiFlowers'],['lily','Lily Bouquet in Bloom','Flowers','lily.html','arimecoa',gh+'arimecoa/GIVEAWAY-ASCII/blob/main/lily_bouquet.html']]
const reels=[
 ['code-sakura','Code Sakura','Flowers'],
 ['particle-rose-bouquet','Particle Roses','Flowers'],
 ['gypsophila-golden','Golden Gypsophila','Flowers'],
 ['one-tree-four-seasons','One Tree, Four Seasons'],
 ['her-garden','Her Garden','Flowers'],
 ['love-words-flower','The Language of Love','Flowers'],
 ['christmas-tree-sentences','Christmas Tree of Words'],
]
for(const [id,title,category] of reels){
 const file=id==='her-garden'?'/index.html?q=low':'.html'
 pieces.push([id,title,category||'Reels','reels/'+id+file,'Arpita Tech AI',gh+'hamzaghaffar029/creative-code-reels-main/tree/main/'+id])
}
// Feature the two native lily animations first.
const featured=['bloom','lily','curtain','butterflies','code-sakura','particle-rose-bouquet','koi']
const all=[...featured.map(id=>pieces.find(a=>a[0]===id)),...pieces.filter(a=>!featured.includes(a[0]))]
let current
$('#total').textContent=all.length+' artworks'
$('#grid').innerHTML=all.map(([id,title])=>`<article><a href="#${id}">
  <div class="pic"><img alt="" loading="lazy" src="thumb/${id}.jpg${id==="bloom"?"?v=2":""}"></div>
  <div class="name">${title}${arrow}</div>
</a></article>`).join('')
const modal=$('dialog')
function route(){
 current=all.find(a=>a[0]===location.hash.slice(1))
 if(!current){modal.close();$('#stage').replaceChildren();document.title='ASCII Garden';return}
 const [id,title,,live,artist,url]=current
 document.title=title+' | ASCII Garden'
 $('strong').textContent=title
 $('#credit').textContent='By '+artist+' ↗'
 $('#credit').href=url
 $('#stage').innerHTML=`<iframe title="${title}" src="art/${live}" allowfullscreen></iframe>`
 if(!modal.open)modal.showModal()
}
function step(n){
 history.replaceState(null,'','#'+all[(all.indexOf(current)+n+all.length)%all.length][0]);route()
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
route()
