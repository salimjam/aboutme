(() => {
  const rail = document.querySelector('.stage-nav');
  const buttons = [...rail.querySelectorAll('button')];
  const groups = [...document.querySelectorAll('.pillar')];
  const expand = document.querySelector('#expand-all');
  function show(index, focus = false) {
    for (const [n,b] of buttons.entries()) {
      b.setAttribute('aria-pressed',String(n===index));
      document.getElementById(b.getAttribute('aria-controls')).hidden=n!==index;
      if (focus && n===index) b.focus();
    }
  }
  buttons.forEach((button,i)=>{
    button.addEventListener('click',()=>show(i));
    button.addEventListener('keydown',event=>{
      const to={ArrowLeft:(i+buttons.length-1)%buttons.length,ArrowRight:(i+1)%buttons.length,Home:0,End:buttons.length-1};
      if(Object.hasOwn(to,event.key)){event.preventDefault(); show(to[event.key],true);}
    });
  });
  rail.hidden=false;
  show(buttons.length-1);
  const allOpen=()=>groups.every(group=>group.open);
  function label(){expand.textContent=allOpen()?'Collapse all areas':'Expand all areas';}
  expand.addEventListener('click',()=>{
    const next=!allOpen();
    for (const group of groups) group.open=next;
    label();
  });
  groups.forEach(group=>group.addEventListener('toggle',label));
  function anchor(){
    const target=document.getElementById(location.hash.slice(1));
    if(target?.matches('.pillar'))target.open=true;
    if(target?.matches('.step'))show(buttons.findIndex(b=>b.getAttribute('aria-controls')===target.id));
  }
  window.addEventListener('hashchange',anchor);
  anchor();
})();
