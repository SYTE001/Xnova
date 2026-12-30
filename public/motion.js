const root = document.documentElement
const intro = document.querySelector('.intro')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const mark=document.querySelector('header .brand')
let end
function finish() {
  clearTimeout(end)
  root.classList.remove('opening','placed')
}
function placeMark(){
  // Offset coordinates exclude the intro transform itself.
  const w=mark.offsetWidth, h=mark.offsetHeight
  const x=document.documentElement.clientWidth/2-mark.offsetLeft-w/2
  const y=innerHeight/2-mark.offsetTop-h/2
  mark.style.setProperty('--cx',x+'px')
  mark.style.setProperty('--cy',y+'px')
  mark.style.setProperty('--magnify',Math.min(3.35,innerWidth*.66/w,innerHeight*.21/h))
  mark.style.setProperty('--offset',(w-getComputedStyle(mark.querySelector('svg')).width.replace('px',''))/2+'px')
  root.classList.add('placed')
}
function play() {
  if (reduce.matches || scrollY>4) return finish()
  root.classList.add('opening')
  placeMark()
  end = setTimeout(finish, 2850)
}
if (root.classList.contains('opening')) play()
document.fonts.ready.then(()=>{if(root.classList.contains('opening'))placeMark()})
mark.addEventListener('click', e=>{
  if(scrollY<5 && !root.classList.contains('opening')){
    e.preventDefault()
    play()
  }
})
intro.addEventListener('click',finish)
for(const event of ['keydown','wheel','touchmove','pagehide','resize']){
  addEventListener(event,finish,{passive:true})
}
reduce.addEventListener('change',finish)
if ('IntersectionObserver' in window && !reduce.matches) {
  const appear = new IntersectionObserver(entries => {
    for(const item of entries) if(item.isIntersecting){
      item.target.classList.remove('waiting')
      appear.unobserve(item.target)
    }
  },{rootMargin:'0px 0px -4% 0px'})
  document.querySelectorAll('#work h2,article,#about>div,.toolset,#contact>*').forEach(el=>{
    el.classList.add('reveal')
    if (el.getBoundingClientRect().top > innerHeight * .96){
      el.classList.add('waiting')
      appear.observe(el)
    }
  })
}

const fine=matchMedia('(hover:hover) and (pointer:fine)')
const hero=document.querySelector('.hero')
const art=document.querySelectorAll('.body div')
function track(event){
  if(!fine.matches || reduce.matches)return
  const box=hero.getBoundingClientRect()
  const x=event?(event.clientX-box.left)/box.width-.5:0
  const y=event?(event.clientY-box.top)/box.height-.5:0
  art.forEach((el,i)=>{
    const depth=i?32:-21
    el.style.transform='translate('+x*depth+'px,'+y*depth+'px) rotate('+x*depth*.23+'deg)'
  })
}
hero.onpointermove=track
hero.onpointerleave=()=>track(null)
for(const el of document.querySelectorAll('.actions>* ,article')){
  const shot=el.querySelector('.shot')
  const target=shot||el
  el.onpointermove=e=>{
    if(reduce.matches||!fine.matches)return
    const r=el.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5
    target.style.transform=shot?
      'perspective(950px) translateY(-8px) rotateX('+(-y*9)+'deg) rotateY('+(x*11)+'deg)':
      'translate('+x*13+'px,'+y*10+'px)'
  }
  el.onpointerleave=()=>target.style.transform=''
}

for(const card of document.querySelectorAll('article')){
  const dialog=document.getElementById(card.querySelector('button').dataset.project)
  const wrap=document.createElement('div')
  wrap.className='info'
  wrap.append(...dialog.querySelectorAll('h2,p,a'))
  const cover=document.createElement('div')
  cover.className='cover'
  const shot=card.querySelector('img').cloneNode()
  if(dialog.id==='music'){
    const studio=document.createElement('div')
    studio.className='studio'
    studio.append(shot)
    cover.append(studio)
  }else cover.append(shot)
  dialog.append(cover,wrap)
  const close=dialog.querySelector('.close')
  const ease='cubic-bezier(.22,.78,.18,1)'
  function origin(){
    const a=card.getBoundingClientRect(), b=dialog.getBoundingClientRect()
    const dx=a.left+a.width/2-b.left-b.width/2
    const dy=a.top+a.height/2-b.top-b.height/2
    return 'translate('+dx+'px,'+dy+'px) scale('+Math.min(a.width/b.width,a.height/b.height,.92)+')'
  }
  card.onclick=()=>{
    dialog.classList.remove('closing')
    dialog.showModal()
    dialog.scrollTop=0
    if(reduce.matches)return
    dialog.animate([{transform:origin(),opacity:.35},{transform:'none',opacity:1}],{duration:540,easing:ease})
    wrap.animate([{transform:'translateY(30px)',opacity:0},{transform:'none',opacity:1}],{delay:125,duration:420,fill:'backwards',easing:ease})
  }
  function dismiss(){
    if(dialog.classList.contains('closing'))return
    if(reduce.matches){dialog.close();return}
    dialog.classList.add('closing')

    const dest=origin()
    dialog.animate([{transform:getComputedStyle(dialog).transform,opacity:1},{transform:dest,opacity:0}],{duration:320,easing:'cubic-bezier(.48,0,.3,1)'}).onfinish=()=>dialog.close()
  }
  close.onclick=dismiss
  dialog.oncancel=e=>{e.preventDefault();dismiss()}
  dialog.onclick=e=>{
    const r=dialog.getBoundingClientRect()
    if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dismiss()
  }
}
