const modes=document.querySelectorAll('.modes button')
for(const mode of modes)mode.onclick=()=>{
  for(const item of modes){
    item.setAttribute('aria-pressed',String(item===mode))
    document.getElementById(item.getAttribute('aria-controls')).hidden=item!==mode
  }
}
const viewer=document.querySelector('.viewer')
const slides=[...document.querySelectorAll('[data-slide] img')]
const names=['My Music','Library','Now Playing','Lyrics']
const preview=viewer.querySelector('#preview')
const canvas=viewer.querySelector('.canvas')
const zoom=viewer.querySelector('#zoom')
let index=0
function resize(large){
  canvas.classList.toggle('large',large)
  preview.style.width=large?Math.max(1365,Math.min(canvas.clientWidth,canvas.clientHeight*1365/767)*1.7)+'px':''
  zoom.textContent=large?'Fit screen':'Zoom in'
  canvas.scrollTo((canvas.scrollWidth-canvas.clientWidth)/2,(canvas.scrollHeight-canvas.clientHeight)/2)
}
function show(i){
  index=(i+slides.length)%slides.length
  preview.src=slides[index].src
  preview.alt=slides[index].alt
  viewer.querySelector('#caption').textContent=names[index]
  viewer.querySelector('#count').textContent=(index+1)+' / '+slides.length
  resize(false)
}
slides.forEach((img,i)=>img.parentElement.onclick=()=>{viewer.showModal();show(i)})
zoom.onclick=preview.onclick=()=>resize(!canvas.classList.contains('large'))
viewer.querySelector('#close').onclick=()=>viewer.close()
viewer.querySelector('#prev').onclick=()=>show(index-1)
viewer.querySelector('#next').onclick=()=>show(index+1)
viewer.onkeydown=e=>{
  if(canvas.classList.contains('large'))return
  if(e.key==='ArrowRight')show(index+1)
  if(e.key==='ArrowLeft')show(index-1)
}
