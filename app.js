const K='routine-v1',$=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,8);
const def=[['Modlitby',['Fajr','Dhuhr','Asr','Maghrib','Isha']],
['Práce',['$TAV','Elite','Mas. 1','Mas. 2','Wolt']],
['Úklid',['Masérna','Pokoj','Písek','Prádlo','Kuchyně','Prach','Vysát']],
['Self care',['Bůčo | Kafe | Voda | Záchod','Inter-oral face pulling','Kompenzačky','Zuby + oil pulling','Sprcha','Outfit','Gym']],
['Grooming',['Vousy – neděle','Nehty – čtvrtek','Vlasy – úterý','Obočí','Podpaží']]];
let S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=S||{s:def.map(([n,t])=>({id:uid(),n,t:t.map(x=>({id:uid(),n:x}))})),d:{}};
let v='today',ed=false,off=0,drag,tg,bf,y0,sc0;
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const tk=()=>key(new Date());
const total=()=>S.s.reduce((a,s)=>a+s.t.length,0);
const pct=k=>{const e=S.d[k];return e&&e.t?Math.min(100,Math.round(100*e.d.length/e.t)):0};
function save(){const e=S.d[tk()],ids=new Set(S.s.flatMap(s=>s.t.map(t=>t.id)));
if(e){e.d=e.d.filter(i=>ids.has(i));e.t=ids.size}
localStorage.setItem(K,JSON.stringify(S))}
function head(){const e=S.d[tk()],n=e?e.d.length:0,t=total(),p=t?Math.round(100*n/t):0;
$('#date').textContent=new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'numeric',year:'numeric'});
$('#pct').textContent=n+'/'+t+'  '+p+'%';$('#fill').style.width=p+'%'}
const nav=t=>`<div class="nv"><button data-a="prev">‹</button><b>${t}</b><button data-a="next">›</button></div>`;
function today(){const e=S.d[tk()],dn=e?e.d:[];
return `<div class="tools"><button data-a="edit">${ed?'Done':'Edit'}</button>${ed?'<button data-a="addsec">+ Section</button>':'<button data-a="reset">Reset all</button>'}</div>`
+S.s.map(s=>`<section data-s="${s.id}"><h2>${ed?`<input data-sn value="${esc(s.n)}">`:esc(s.n)}</h2><div class="list">`
+s.t.map(t=>ed?`<div class="row" data-t="${t.id}"><i class="h">≡</i><input value="${esc(t.n)}"><button class="x" data-a="del">✕</button></div>`
:`<div class="row${dn.includes(t.id)?' done':''}" data-t="${t.id}"><b class="box"></b><span>${esc(t.n)}</span></div>`).join('')
+'</div>'+(ed?'<button data-a="add">+ Task</button><button data-a="delsec">Delete section</button>':'')+'</section>').join('')}
function week(){const m=new Date();m.setDate(m.getDate()-((m.getDay()+6)%7)+off*7);let h='',sum=0;
for(let i=0;i<7;i++){const d=new Date(m);d.setDate(m.getDate()+i);const k=key(d),p=pct(k);sum+=p;
h+=`<div class="wk${k==tk()?' now':''}"><span>${d.toLocaleDateString(undefined,{weekday:'short',day:'numeric'})}</span><div class="bar"><i style="width:${p}%"></i></div><em>${p}%</em></div>`}
return nav('Week of '+m.toLocaleDateString(undefined,{day:'numeric',month:'short'}))+h+`<p class="sum">Average ${Math.round(sum/7)}%</p>`}
function month(){const f=new Date();f.setDate(1);f.setMonth(f.getMonth()+off);
const y=f.getFullYear(),mo=f.getMonth(),n=new Date(y,mo+1,0).getDate();let c='',tot=0,days=0;
for(let i=0;i<(f.getDay()+6)%7;i++)c+='<div></div>';
for(let d=1;d<=n;d++){const k=key(new Date(y,mo,d)),p=pct(k);if(S.d[k]){tot+=p;days++}
c+=`<div class="c${k==tk()?' now':''}"><b>${d}</b><u style="width:${p}%"></u></div>`}
return nav(f.toLocaleDateString(undefined,{month:'long',year:'numeric'}))+'<div class="cal">'+'MTWTFSS'.split('').map(x=>`<small>${x}</small>`).join('')+c+'</div>'
+`<p class="sum">${days?`Average ${Math.round(tot/days)}% over ${days} tracked days`:'No data yet'}</p>`}
function render(){head();document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==v));
$('#main').innerHTML=v=='today'?today():v=='week'?week():month()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-v],.row');if(!b)return;
if(b.dataset.v){v=b.dataset.v;off=0;ed=false;return render()}
const a=b.dataset.a,sec=b.closest('section'),s=sec&&S.s.find(x=>x.id==sec.dataset.s);
if(!a){if(!ed&&b.matches('.row')){const k=tk(),e2=S.d[k]||(S.d[k]={d:[],t:0}),id=b.dataset.t,i=e2.d.indexOf(id);
i<0?e2.d.push(id):e2.d.splice(i,1);b.classList.toggle('done');save();head()}return}
if(a=='edit'){ed=!ed;return render()}
if(a=='reset'){if(confirm("Clear all of today's checkmarks?")){delete S.d[tk()];save();render()}return}
if(a=='prev'||a=='next'){off+=a=='next'?1:-1;return render()}
if(a=='addsec'){S.s.push({id:uid(),n:'New section',t:[]});save();return render()}
if(a=='delsec'){if(confirm('Delete this section and its tasks?')){S.s=S.s.filter(x=>x!=s);save();render()}return}
if(a=='del'){s.t=s.t.filter(t=>t.id!=b.closest('.row').dataset.t);save();return render()}
if(a=='add'){s.t.push({id:uid(),n:''});save();render();const r=document.querySelectorAll(`[data-s="${s.id}"] .row input`);r[r.length-1].focus()}});
document.addEventListener('input',e=>{const i=e.target,sec=i.closest('section');if(!sec)return;
const s=S.s.find(x=>x.id==sec.dataset.s);
if(i.hasAttribute('data-sn'))s.n=i.value;else s.t.find(t=>t.id==i.closest('.row').dataset.t).n=i.value;save()});
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.h');if(!h)return;e.preventDefault();
drag=h.closest('.row');y0=e.clientY;sc0=$('#main').scrollTop;drag.classList.add('drag');h.setPointerCapture(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!drag)return;const m=$('#main'),mr=m.getBoundingClientRect();
if(e.clientY<mr.top+60)m.scrollTop-=10;else if(e.clientY>mr.bottom-60)m.scrollTop+=10;
drag.style.transform=`translateY(${e.clientY-y0+m.scrollTop-sc0}px)`;
document.querySelectorAll('.ot,.ob').forEach(x=>x.classList.remove('ot','ob'));tg=null;
for(const r of document.querySelectorAll('.row')){if(r==drag)continue;const q=r.getBoundingClientRect();
if(e.clientY>=q.top&&e.clientY<=q.bottom){bf=e.clientY<q.top+q.height/2;tg=r;r.classList.add(bf?'ot':'ob');break}}});
function end(){if(!drag)return;const id=drag.dataset.t;
if(tg){let t;S.s.forEach(s=>{const i=s.t.findIndex(x=>x.id==id);if(i>=0)t=s.t.splice(i,1)[0]});
const s2=S.s.find(s=>s.id==tg.closest('section').dataset.s);
s2.t.splice(s2.t.findIndex(x=>x.id==tg.dataset.t)+(bf?0:1),0,t);save()}
drag=tg=null;render()}
document.addEventListener('pointerup',end);
document.addEventListener('pointercancel',()=>{tg=null;end()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!ed&&!drag)render()});
render();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js'));
