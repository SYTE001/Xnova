const buttons=document.querySelectorAll('.switch button')
for(const button of buttons)button.onclick=()=>{
  for(const item of buttons){
    const current=item===button
    item.setAttribute('aria-pressed',String(current))
    document.getElementById(item.getAttribute('aria-controls')).hidden=!current
  }
}
