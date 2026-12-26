// Reveal the original Python-rendered glyphs in small groups along growth paths.
function drawOpening(canvas,id){
  const image=new Image()
  image.onerror=()=>{image.onerror=null;image.src='art/'+id+'.webp'}
  image.onload=()=>{
    if(!canvas.isConnected)return
    const w=canvas.width=image.width,h=canvas.height=image.height
    const ctx=canvas.getContext('2d')
    const finish=()=>{
      ctx.globalAlpha=1
      ctx.drawImage(image,0,0)
      canvas.dataset.complete='true'
    }
    canvas.onclick=finish
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return finish()
    const bins=Array.from({length:220},()=>[])
    const size=Math.round(w/90)
    const sample=document.createElement('canvas')
    sample.width=Math.ceil(w/size)
    sample.height=Math.ceil(h/size)
    const brush=sample.getContext('2d')
    brush.drawImage(image,0,0,sample.width,sample.height)
    let rgb
    try{rgb=brush.getImageData(0,0,sample.width,sample.height).data}catch{}
    const heart=id.includes('kal')
    const variant=flowers.findIndex(f=>f[0]===id)%4
    for(let y=0;y<h;y+=size)for(let x=0;x<w;x+=size){
      const k=4*(y/size*sample.width+x/size)
      const light=rgb?Math.max(rgb[k],rgb[k+1],rgb[k+2]):70
      if(light<2)continue
      const u=x/w-.5,v=y/h
      const angle=Math.atan2(u,.48-v)
      const radius=Math.hypot(u,(v-.48)*h/w)
      let t=1-v+Math.abs(u)*.16
      if(heart)t=id==='ask-kalbi'?radius*1.5:Math.abs(angle)/Math.PI
      else if(variant===1)t+=.08*Math.sin(u*13+v*7)
      else if(variant===2)t+=.06*Math.cos(angle*5+radius*12)
      else if(variant===3)t=.7*t+.4*Math.hypot(u,v-.74)
      const bucket=Math.min(219,Math.max(0,Math.floor(210*(t-.08+Math.random()*.085))))
      bins[bucket].push({x,y,light})
    }
    const first=bins.findIndex(b=>b.length)
    const last=bins.findLastIndex(b=>b.length)
    let cursor=first,start
    const sparks=[]
    ctx.font='bold '+size+'px monospace'
    ctx.textBaseline='top'
    function frame(now){
      if(!canvas.isConnected||canvas.dataset.complete)return
      start??=now
      const end=first+Math.floor((now-start)/4700*(last-first+1))
      if(end>last)return finish()
      ctx.globalAlpha=1
      for(;cursor<=end;cursor++){
        for(const {x,y,light} of bins[cursor]){
          ctx.drawImage(image,x,y,size,size,x,y,size,size)
          if(light>28&&Math.random()<.21){
            ctx.fillStyle=heart?'#ffb3dd':'#fff1cc'
            ctx.fillText('✧+.*'[Math.floor(Math.random()*4)],x,y)
            sparks.push({x,y,until:now+90+Math.random()*230})
          }
        }
      }
      for(let i=sparks.length-1;i>=0;i--){
        const {x,y,until}=sparks[i]
        if(now<until)continue
        ctx.drawImage(image,x,y,size,size,x,y,size,size)
        sparks.splice(i,1)
      }
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  }
  image.src='renders/'+id+'.webp'
}
