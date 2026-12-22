"use strict";
const one = selector=>document.querySelector(selector);
const all = selector=>[...document.querySelectorAll(selector)];
const url = new URL(location.href), params=url.searchParams;
const home=one('#cards'), story=one('.story-page');
const base=story?'../':'';
const files={transformation:'Technology Transformation',platform:'Platform & Cloud Engineering',production:'Production Services & SRE',ai:'AI & Automation',product:'Technology Product Management',delivery:'Programme Delivery'};
let role=Object.hasOwn(roles,params.get('work'))?params.get('work'):'featured';
let mode=['cards','table'].includes(params.get('view'))?params.get('view'):role==='all'?'table':'cards';
let query=(params.get('q')||'').slice(0,100);
let cv=Object.hasOwn(files,params.get('cv'))?params.get('cv'):roles[role][2];
const aiContext=document.body.classList.contains('ai-page') || backFromAI();
function backFromAI(){return params.get('origin')==='innovation'||(story&&!params.has('work')&&/case-1[012]/.test(location.pathname))}
const backFrom=params.get('origin');
const menu=one('#menu');
function setMenu(open){
  menu.setAttribute('aria-expanded',open);
  one('#navigation').classList.toggle('open',open);
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
function state(){
  const s=new URLSearchParams({work:role,view:mode});
  if(query)s.set('q',query);
  if(cv!==roles[role][2])s.set('cv',cv);
  return s;
}
function remember(){
  const next=new URL(location.href);
  next.search=state().toString();
  try{history.replaceState(null,'',next)}catch{}
}
function updateCv(){
  const downloadCv=aiContext?'ai':cv;
  all('[data-resume]').forEach(a=>{
    a.href=base+'resumes/'+downloadCv+'.pdf';
    a.download='Salim_Jamadar_'+files[downloadCv].replace(/[^a-zA-Z]+/g,'_')+'.pdf';
    a.title='Download '+files[downloadCv]+' résumé';
  });
  if(home){
    one('#cv').value=cv;
    one('#readcv').href=one('#matching').href='resumes/'+cv+'.html?'+state();
    one('#matching').textContent=files[cv]+' résumé';
  }
  all('#navigation a,.brand,#lab a,.story-body aside a,.subpage .pageintro a,.ai-page .area-link,.ai-page .actions a[href^="cases/"],.ai-page .actions a[href^="ease"],.subpage .return a[href^="cases/"],.subpage .return a[href^="ease"]').forEach(a=>{
    if(!a.dataset.link)a.dataset.link=a.getAttribute('href');
    const [path,hash]=a.dataset.link.split('#');
    if(path){
      const [staticPath,custom]=path.split('?');
      const newParams=state();
      for(const [k,v] of new URLSearchParams(custom))newParams.set(k,v);
      a.href=staticPath+'?'+newParams+(hash?'#'+hash:'');
    }
  });
}
function filename(id){return 'case-'+String(id).padStart(2,'0')+'.html'}
function render(){
  const cards=mode==='cards';
  const ids=roles[role][1];
  all('[data-work]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.work===role||(role==='delivery'&&el.dataset.work==='product')));
  all('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.mode===mode));
  one('#cards').hidden=!cards;
  one('#catalogue').hidden=cards;
  one('#search-box').hidden=role!=='all';
  one('#all').textContent=role==='all'?'Back to featured cases':'View all 15 cases';
  const rows=one('#catalogue tbody');
  let count=0;
  const wanted=query.trim().toLowerCase().split(/\s+/);
  all('[data-id]').forEach(el=>el.hidden=true);
  for(const id of ids){
    const article=one('#case-'+id), row=one('tr[data-id="'+id+'"]');
    const match=wanted.every(k=>(article.textContent+' '+(article.dataset.keywords||'')+' '+row.textContent).toLowerCase().includes(k));
    article.hidden=row.hidden=!match;
    home.append(article);rows.append(row);
    if(match)count++;
  }
  one('#count').textContent=count+' of 15 cases';
  one('#no-hits').hidden=!!count;
  updateCv();
}
if(home){
  for(const [key,label] of Object.entries(files))one('#cv').add(new Option(label,key));
  one('#cv').onchange=e=>{cv=e.target.value;updateCv();remember()};
  function pick(key){
    role=key;query=one('#search').value='';
    if(key!=='all')cv=roles[key][2];
    if(key==='all')mode='table';
    if(key==='featured')mode='cards';
    render();remember();
  }
  all('[data-work]').forEach(b=>b.onclick=()=>pick(b.dataset.work));
  all('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;render();remember()});
  one('#all').onclick=()=>{pick(role==='all'?'featured':'all');one('#solutions').scrollIntoView();one('[data-work="'+role+'"]').focus({preventScroll:true})};
  one('#search').maxLength=100;
  one('#search').value=query;
  one('#search').oninput=e=>{query=e.target.value;render();remember()};
  one('#reset').onclick=()=>{query=one('#search').value='';render();remember();one('#search').focus()};
  function jump(){
    const aliases={'#impact':'solutions','#cornerstones':'solutions','#contact':'resumes','#expertise':'leadership'};
    if(location.hash==='#calculator'||location.hash==='#ease'){location.replace('ease.html'+(location.hash==='#calculator'?'#calculator':''));return}
    const target=document.getElementById(aliases[location.hash]||location.hash.slice(1));
    if(target?.matches('details')){
      target.open=true;
      if(target.parentElement.closest('details'))target.parentElement.closest('details').open=true;
      target.scrollIntoView();
    } else if(aliases[location.hash])target.scrollIntoView();
  }
  addEventListener('hashchange',jump);
  function travel(a){
    if(!a)return;
    const u=new URL(a.href);
    const pos=state();
    if(a.closest('#bnp'))pos.set('origin','bnp');
    else pos.set('y',Math.round(scrollY));
    u.search=pos.toString();a.href=u.href;
  }
  for(const type of ['click','auxclick','contextmenu'])document.addEventListener(type,e=>travel(e.target.closest('a[href^="cases/"],.read,.metrics a:not([href^="#"])')),true);
  render();
  jump();
  if(params.has('y')&&Number.isFinite(+params.get('y'))){
    const y=Math.max(0,+params.get('y'));
    addEventListener('load',async()=>{await document.fonts.ready;requestAnimationFrame(()=>{window.scrollTo(0,y);remember()})});
  }
  const sections=['home','solutions','lab','career','resumes'];
  function mark(){
    const active=sections.filter(k=>one('#'+k).getBoundingClientRect().top<=130).pop()||'home';
    all('#navigation a').forEach((a,i)=>{
      if(i===Math.min(3,sections.indexOf(active)))a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  document.addEventListener('scroll',mark,{passive:true});mark();
}else{
  updateCv();
  if(story){
    const id=Number(location.pathname.match(/case-(\d+)/)?.[1]), s=state();
    if(params.has('y')&&Number.isFinite(+params.get('y')))s.set('y',params.get('y'));
    const ids=roles[role][1].includes(id)&&!query?roles[role][1]:roles.all[1];
    const n=ids.indexOf(id);
    const back=one('.back');
    back.href='../index.html?'+s+(s.has('y')?'':'#solutions');
    back.textContent='Back to '+(role==='all'?'all cases':roles[role][0]+' cases');
    if(['innovation','ease'].includes(backFrom)){
      back.href='../'+backFrom+'.html?'+s+(backFrom==='innovation'?(id===11?'#area-2':'#area-0'):'');back.textContent=backFrom==='ease'?'Back to EASE':'Back to AI & Innovation';
    }else if(backFrom==='bnp'){
      back.href='../index.html?'+s+'#bnp';back.textContent='Back to BNP Paribas experience';
    }else if(!params.has('work')){
      back.href='../index.html?work=all#solutions';back.textContent='All case studies';
    }
    all('.journey a').forEach((a,i)=>{
      const next=ids[(n+(i?1:-1)+ids.length)%ids.length];
      a.href=filename(next)+(params.has('work')?'?'+s:'');
      a.lastChild.textContent=caseNames[next];
    });
    one('.print').onclick=()=>window.print();
  }
}
document.documentElement.classList.add('ready');
