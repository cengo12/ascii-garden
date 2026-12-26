// Coordinates use a 180 x 320 portrait. Each entry records the tie point,
// stem base, bloom shape and the centers and radii in the Python render.
const arrangements={
 'fener-laleler':[65,180,30,222,'cup',[[40,110,14],[56,78,18],[72,102,16],[88,117,15],[104,86,18],[130,99,20],[141,126,14],[83,145,13],[112,144,13],[129,158,13],[103,164,12],[126,181,11]]],
 'kor-guller':[74,196,26,239,'rose',[[60,96,23],[91,74,22],[141,84,23],[112,103,21],[155,123,20],[67,126,26],[115,126,30]]],
 'lavanta-buketi':[90,215,90,264,'spike',Array.from({length:19},(_,i)=>[28+i*6.8,86+Math.abs(i-9)*3+8*Math.sin(i*4),6])],
 'aycicegi-buketi':[43,224,35,261,'sun',[[39,71,22],[97,37,17],[122,70,28],[140,107,21],[125,140,21],[38,96,18],[69,63,26],[86,109,33]]],
 'yildiz-isiginda-guller':[90,199,85,265,'rose',[[39,53,7],[142,68,8],[58,93,25],[109,81,22],[60,140,28],[114,133,28]]],
 'muge-buketi':[90,205,91,264,'bell',cluster(9,6,92,130,56,43,9)],
 'kelebek-cicekleri':[91,173,92,235,'star',cluster(10,7,86,105,61,49,8)],
 'isiktan-sakayiklar':[85,225,72,320,'rose',[[121,72,46],[45,138,46],[132,196,45]]],
 'sakayik-buketi':[53,207,29,255,'rose',[[93,94,22],[68,121,23],[123,116,22],[97,141,26]]],
 'papatya-buketi':[86,201,91,291,'daisy',[[120,43,27],[62,56,28],[109,70,26],[36,88,19],[139,96,21],[65,95,29],[45,152,22],[62,130,21],[145,132,22],[104,129,34]]],
 'kokina-buketi':[90,216,91,246,'berry',cluster(9,6,92,112,65,53,9)],
 'opal-laleler':[103,231,105,291,'cup',[[94,71,51],[66,143,45],[90,227,36],[128,177,47]]],
 'ay-isiginda-sakura':[119,226,135,271,'star',cluster(7,5,88,144,57,44,11)],
 'lale-buketi':[80,218,77,271,'cup',[[40,91,16],[66,57,15],[102,51,17],[136,72,17],[77,78,15],[103,79,15],[148,98,14],[48,115,18],[79,103,16],[124,106,16],[96,128,18],[114,121,15]]],
 'isiyan-lilyum':[103,257,104,320,'lily',[[95,103,78],[144,186,22],[42,206,65]]],
 'lilyum-buketi':[88,227,95,252,'lily',[[55,112,21],[114,116,21],[82,102,25],[132,150,27],[45,154,28],[82,147,15],[113,157,22]]]
}
function cluster(cols,rows,x,y,w,h,r){
 const result=[]
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const u=(i+.5)/cols*2-1,v=(j+.5)/rows*2-1
  if(u*u+v*v<1)result.push([x+u*w+3*Math.sin(j+i*5),y+v*h+3*Math.cos(i+j*3),r])
 }
 return result
}
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
const tau=Math.PI*2

function drawOpening(canvas,id){
 const image=new Image()
 image.onerror=()=>{image.onerror=null;image.src='art/'+id+'.webp'}
 image.onload=()=>{
  if(!canvas.isConnected)return
  canvas.width=image.width
  canvas.height=image.height
  const ctx=canvas.getContext('2d',{alpha:false})
  ctx.scale(image.width/180,image.height/320)
  function finish(){
   ctx.globalAlpha=1
   ctx.drawImage(image,0,0,180,320)
   canvas.dataset.complete='true'
  }
  canvas.onclick=finish
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return finish()
  const draw=arrangements[id]?bouquet(ctx,image,arrangements[id]):heartScene(ctx,image,id)
  let start,previous=-100
  function frame(now){
   if(!canvas.isConnected||canvas.dataset.complete)return
   start??=now
   const t=(now-start)/1000
   if(t>=7.6)return finish()
   if(now-previous>=30){
    previous=now
    ctx.globalAlpha=1
    ctx.fillStyle='#000'
    ctx.fillRect(0,0,180,320)
    draw(t)
   }
   requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
 image.src='renders/'+id+'.webp'
}

function bouquet(ctx,image,[kx,ky,bx,by,type,points]){
 const cup=type==='cup'||type==='bell',spike=type==='spike'
 const petals={rose:13,sun:22,daisy:17,lily:6,star:5,cup:6,bell:5,berry:7,spike:5}[type]
 // Assign each patch of original typography to one bloom, even in overlapping heads.
 const heads=points.map(([x,y,r],i)=>{
  const lean=(x-kx)*.18
  const delay=.87*(.5+.5*Math.sin(i*4.1))+.4*(1-y/320)
  return {x,y,r,lean,delay,tiles:[],i}
 })
 const cell=1.5
 for(let y=0;y<320;y+=cell)for(let x=0;x<180;x+=cell){
  let nearest,dist=1.1
  for(const h of heads){
   const d=Math.hypot(x-h.x,y-h.y)/h.r
   if(d<dist){nearest=h;dist=d}
  }
  if(!nearest)continue
  const {x:cx,y:cy}=nearest
  const a=Math.atan2(y-cy,x-cx)
  const phase=(a/tau*petals+dist*(type==='rose'?.6:0))
  const fold=Math.cos(phase*tau)
  nearest.tiles.push({x,y,dx:x-cx,dy:y-cy,dist,fold,lag:.12*Math.sin(Math.round(phase)*12.7)+.1*fold})
 }
 function stem(h,t){
  const {x,y,r,i,delay}=h
  const growth=smooth((t-delay*.65)/2.55)
  const bend=(x-kx)*.36+Math.sin(i*7)*9
  const path=u=>{
   const v=1-u
   return [v*v*bx+2*u*v*(kx+bend)+u*u*x,v*v*by+2*u*v*ky+u*u*y]
  }
  const count=Math.ceil(Math.hypot(x-bx,y-by)/1.45)
  const thick=heads.length<=6?1.55:heads.length<15?.92:.48
  ctx.beginPath()
  ctx.moveTo(bx,by)
  for(let n=1;n<=30;n++)ctx.lineTo(...path(growth*n/30))
  ctx.lineWidth=thick
  ctx.strokeStyle='#416638'
  ctx.stroke()
  ctx.font='bold 2.4px monospace'
  for(let n=0;n<count*growth;n++){
   const [px,py]=path(n/count)
   ctx.fillStyle=['#547448','#a4c889','#789857','#405d3b'][n%4]
   ctx.fillText('|:x+'[n%4],px-.65,py)
  }
  if(i%Math.ceil(heads.length/9)===0){
   const u=.43+.16*Math.sin(i*4)
   const [px,py]=path(u)
   const size=smooth((growth-u)*2.7)
   const side=i%2?1:-1
   ctx.beginPath()
   ctx.moveTo(px,py)
   ctx.quadraticCurveTo(px+side*6*size,py-19*size,px+side*26*size,py-16*size)
   ctx.quadraticCurveTo(px+side*15*size,py-5*size,px,py)
   ctx.fillStyle='#315b34'
   ctx.fill()
   for(let j=0;j<26*size;j++){
    const f=j/26
    const width=3.7*Math.sin(Math.PI*f/size)
    for(let a=-width;a<width;a+=1.2){
     ctx.fillStyle=a<0?'#4b7646':'#92b471'
     ctx.fillText(a<0?'+':'·',px+side*(j*.72+a),py-j*.88+f*f*7+a)
    }
   }
  }
  if(growth>.74){
   const [px,py]=path(growth)
   const bud=smooth((growth-.74)/.26)*(1-smooth((t-2.75-delay)/1.3))
   const len=Math.min(16,r*.7)*bud
   ctx.fillStyle='#b0c98c'
   for(let j=0;j<len;j+=1.2){
    const width=Math.sin(j/len*Math.PI)*len*.28
    for(let a=-width;a<=width;a+=1.3)ctx.fillText(a>0?'+':'*',px+a,py-j)
   }
  }
 }
 const sx=image.width/180,sy=image.height/320
 function bloom(h,t){
  const {x,y,r,lean,delay,tiles}=h
  const age=(t-2.35-delay)/2.65
  if(age<=0)return
  const progress=smooth(age)
  const fade=smooth(age*5)
  ctx.globalAlpha=fade
  for(const p of tiles){
   const open=smooth((age-p.lag*.32-p.dist*.09)*1.2)
   // Petals pivot outward from a narrow vertical bud. Petal tips trail the bases.
   const curl=(1-open)*p.dist
   const dx=p.dx*(.12+.88*open)+lean*curl*.38
   const dy=p.dy*(cup?.58+.42*open:open)-r*curl*(.49+.14*p.fold)
   const edge=clamp((1.1-p.dist)*7)
   ctx.globalAlpha=fade*edge
   const patch=cell+.1+.65*Math.sin(open*Math.PI)
   ctx.drawImage(image,p.x*sx,p.y*sy,cell*sx,cell*sy,x+dx,y+dy,patch,patch)
  }
  if(spike){
   ctx.fillStyle='#9b80fc'
   ctx.font='bold 2.2px monospace'
   ctx.globalAlpha=1-smooth((t-5.4)/1.4)
   for(let n=0;n<30*progress;n++){
    const v=1-n/30
    ctx.fillText(n%2?'✦':'*',x+(kx-x)*v*.42+3*Math.sin(n*4),y+v*49)
   }
  }
 }
 return t=>{
  ctx.globalAlpha=1-smooth((t-5.7)/1.6)
  for(const h of heads)stem(h,t)
  for(const h of heads)bloom(h,t)
  ctx.globalAlpha=smooth((t-5.5)/2.1)
  ctx.drawImage(image,0,0,180,320)
 }
}

function heartScene(ctx,image,id){
 const ribbon=id==='kurdele-kalp'
 return t=>{
  const growth=smooth(t/3.9)
  ctx.font='bold 2.4px monospace'
  for(const side of [-1,1]){
   for(let j=0;j<220*growth;j++){
    const a=Math.PI*(1-j/220),s=Math.sin(a)
    const x=side*16*s*s*s,y=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)
    const width=ribbon?5:3+smooth((t-2.4)/3)*30
    for(let n=0;n<width;n++){
     const k=ribbon?1+.06*Math.sin(a*7+n+t*2):1-n/34
     ctx.fillStyle=['#ffbed9','#e47daf','#a43b75','#ffd4ed'][n%4]
     ctx.fillText(ribbon?'*+.'[j%3]:'love'[j%4],90+x*4.8*k,153-y*4.65*k+(ribbon?-10:0))
    }
   }
  }
  ctx.globalAlpha=smooth((t-3.9)/3.7)
  ctx.drawImage(image,0,0,180,320)
 }
}
