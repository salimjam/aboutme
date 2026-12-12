'use strict';
const {career,cases}=window.PORTFOLIO;
const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;};
function paragraph(label,value){const p=make('p');p.append(make('strong','',label+': '),document.createTextNode(value));return p;}
function diagram(steps){const el=make('div','diagram');el.setAttribute('aria-label','Conceptual solution flow');steps.forEach((nodes,i)=>{if(i)el.append(make('div','arrow','↓'));const stage=make('div','stage');nodes.forEach(t=>stage.append(make('div','node',t)));el.append(stage);});return el;}
function render(tag){const root=document.getElementById('cases');root.replaceChildren();const selected=cases.filter(c=>tag==='All'||c.tag===tag);document.getElementById('count').textContent=`Showing ${selected.length} of ${cases.length} case studies`;selected.forEach(c=>{const card=make('article','case');card.append(make('div','meta',`${c.company} · ${c.tag} · ${c.status}`),make('h3','',c.title),make('div','metric',c.metric),diagram(c.steps),paragraph('Outcome',c.outcome));const details=make('details');details.append(make('summary','','Challenge, contribution & technologies'),paragraph('Challenge',c.challenge),paragraph('My role',c.role),paragraph('Technology',c.tech));const link=make("a","btn","Explore full case study →");link.href=`cases/${c.id}.html`;card.append(details,link);root.append(card);});}
const filters=document.getElementById('filters');['All',...new Set(cases.map(c=>c.tag))].forEach(tag=>{const b=make('button','',tag);b.type='button';b.setAttribute('aria-pressed',String(tag==='All'));b.addEventListener('click',()=>{filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(tag);});filters.append(b);});render('All');
const employerLogos = {
  'BNP Paribas': 'bnp', 'UST Global': 'ust', 'HSBC': 'hsbc',
  'Barclays': 'barclays', 'Principal Global Services': 'principal',
  'BNY Mellon': 'bny', 'EDS / Mphasis, an HP Company': 'mphasis',
  'Computer Sciences Corporation (CSC)': 'csc', 'Infosys': 'infosys',
  'CMS Computer Institute': 'cms'
};
career.forEach((r,i)=>{
  const d=make('details'); d.open=i===0;
  const s=make('summary','career-summary');
  const tile=make('span','employer-logo');
  const logo=make('img'); logo.src=`assets/logos/${employerLogos[r.company]}.png`;
  logo.alt=''; logo.loading='lazy';
  logo.addEventListener('error',()=>tile.replaceChildren(make('span','logo-fallback',r.company.slice(0,3).toUpperCase())));
  tile.append(logo);
  const info=make('span','career-info');
  info.append(make('span','meta',r.date+(r.location?' · '+r.location:'')),make('span','career-title',r.title),make('span','meta',r.company));
  const chevron=make('span','career-chevron','›'); chevron.setAttribute('aria-hidden','true');
  s.append(tile,info,chevron);
  const ul=make('ul'); r.bullets.forEach(b=>ul.append(make('li','',b)));
  d.append(s,ul); document.getElementById('timeline').append(d);
});
