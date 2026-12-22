const K='routine-v1',$=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,8);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const tk=()=>key(new Date()),dd=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c)};
const def=[['Modlitby',['Fajr','Dhuhr','Asr','Maghrib','Isha']],['Práce',['$TAV','Elite','Mas. 1','Mas. 2','Wolt']],
['Úklid',['Masérna','Pokoj','Písek','Prádlo','Kuchyně','Prach','Vysát']],
['Self care',['Bůčo | Kafe | Voda | Záchod','Inter-oral face pulling','Kompenzačky','Zuby + oil pulling','Sprcha','Outfit','Gym']],
['Grooming',['Vousy – neděle','Nehty – čtvrtek','Vlasy – úterý','Obočí','Podpaží']]];
const TR=[['w','💧','Water','ml',250],['c','🔥','Calories','kcal',100],['p','🍗','Protein','g',10],['m','$','Spent','Kč',100]];
const TI=[7,14,21,50,70,90],NM=['Spark','Focus','Warrior','Elite','Legend','Ascended'],NM2=['Rookie',...NM];
const AC=['','#eaeaea','#ffe14d','#ffb300','#46b4ff','#b36bff','#fff3b0'];
let S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=S||{s:def.map(([n,t])=>({id:uid(),n,t:t.map(x=>({id:uid(),n:x}))})),d:{}};
S.g=S.g||{w:3000,c:2500,p:150,m:0};S.n=S.n||[];S.st=S.st||{start:tk(),best:0,log:[]};
if(!S.s.some(s=>s.k)){const i=S.s.findIndex(s=>s.n=='Grooming'),t={id:uid(),n:'Trackers',k:1,t:[]};i<0?S.s.push(t):S.s.splice(i,0,t)}
let v='today',ed=false,off=0,hm='w',nid=null,q='',drag,kd,tg,bf,y0,sc0,tt;
const total=()=>S.s.reduce((a,s)=>a+s.t.length,0);
const ent=k=>S.d[k]||(S.d[k]={d:[],t:0});
const pct=k=>{const e=S.d[k];return e&&e.t?Math.min(100,Math.round(100*e.d.length/e.t)):0};
const days=()=>Math.max(0,Math.round((dd(tk())-dd(S.st.start))/864e5)),tier=n=>TI.filter(x=>n>=x).length;
function xp(){let x=0;for(const k in S.d){const e=S.d[k];x+=e.d.length*10;['w','c','p'].forEach(i=>{if(e.v&&S.g[i]&&e.v[i]>=S.g[i])x+=25})}return x}
const lv=x=>1+Math.floor(Math.sqrt(x/40));
function save(){const e=S.d[tk()],ids=new Set(S.s.flatMap(s=>s.t.map(t=>t.id)));
if(e){e.d=e.d.filter(i=>ids.has(i));e.t=ids.size}localStorage.setItem(K,JSON.stringify(S))}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1900)}
function head(){const e=S.d[tk()],n=e?e.d.length:0,t=total(),p=t?Math.round(100*n/t):0;
$('#date').textContent=new Date().toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'numeric'});
$('#pct').textContent=`Lv ${lv(xp())} · ${n}/${t} · ${p}%`;$('#fill').style.width=p+'%'}
function av(L,t){const c=AC[t],hr=t>=2?c:'#24150e',w=40+Math.min(L,12)*3,a=7+Math.min(L,12)*.7,sk='#d49a6a',X=100-w/2,Y=100+w/2,b=[-4,0,3,3,4,5,5][t];
let p='';if(t){const n=5+t*2;for(let i=0;i<n*2;i++){const r=i%2?.8:1+.1*(i%3),g=i*Math.PI/n;p+=(100+95*r*Math.sin(g)).toFixed(0)+','+(135-120*r*Math.cos(g)).toFixed(0)+' '}}
return `<svg viewBox="0 0 200 240"><defs><radialGradient id="ag"><stop offset="0" stop-color="${c||'#fff'}" stop-opacity=".8"/><stop offset="1" stop-color="${c||'#fff'}" stop-opacity="0"/></radialGradient></defs>`
+(t?`<g class="au"><ellipse cx="100" cy="130" rx="100" ry="125" fill="url(#ag)"/><polygon points="${p}" fill="${c}" opacity=".5"/></g>`:'')
+(L>=9?`<path d="M${X} 108L${Y} 108L${Y+14} 214L${X-14} 214Z" fill="#8a0000"/>`:'')
+`<rect x="78" y="196" width="19" height="40" rx="5" fill="#1b1b1b"/><rect x="103" y="196" width="19" height="40" rx="5" fill="#1b1b1b"/>`
+`<polygon points="${X},112 ${Y},112 ${100+w/3},206 ${100-w/3},206" fill="${sk}"/><polygon points="${X+3},124 ${Y-3},124 ${100+w/3},206 ${100-w/3},206" fill="#101010"/>`
+`<ellipse cx="${X-a+8}" cy="152" rx="${a}" ry="38" fill="${sk}"/><ellipse cx="${Y+a-8}" cy="152" rx="${a}" ry="38" fill="${sk}"/>`
+(L>=6?`<rect x="${X-2*a+8}" y="176" width="${2*a}" height="9" fill="#d4a017"/><rect x="${Y-8}" y="176" width="${2*a}" height="9" fill="#d4a017"/>`:'')
+`<rect x="92" y="96" width="16" height="20" fill="${sk}"/><ellipse cx="100" cy="78" rx="26" ry="30" fill="${sk}"/>`
+[[78,54,13],[92,46,14],[108,46,14],[122,54,13],[72,68,10],[128,68,10],[100,42,13],[84,50,12],[116,50,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${hr}"/>`).join('')
+(L>=3?'<rect x="73" y="52" width="54" height="7" rx="3" fill="#e00"/>':'')
+`<ellipse cx="89" cy="78" rx="5" ry="3.5" fill="#fff"/><ellipse cx="111" cy="78" rx="5" ry="3.5" fill="#fff"/><circle cx="89" cy="78" r="2.6" fill="${t>=4?c:'#222'}"/><circle cx="111" cy="78" r="2.6" fill="${t>=4?c:'#222'}"/>`
+`<path d="M82 ${68-b}L95 ${68+b}M118 ${68-b}L105 ${68+b}" stroke="#1a0f0a" stroke-width="3.5" stroke-linecap="round"/>`
+`<path d="M89 90Q100 85 111 90" fill="none" stroke="#24150e" stroke-width="4"/><path d="M90 103Q100 116 110 103Q100 107 90 103Z" fill="#24150e" stroke="#24150e" stroke-width="2"/>`
+`<path d="${t>=5?'M91 95Q100 108 109 95Z':t>=3?'M92 96Q100 103 108 96':t>=1?'M93 98H107':'M93 100Q100 95 107 100'}" fill="${t>=5?'#fff':'none'}" stroke="#5a2a1a" stroke-width="2"/></svg>`}
const nav=t=>`<div class="nv"><button data-a="prev">‹</button><b>${t}</b><button data-a="next">›</button></div>`;
function today(){const e=S.d[tk()],dn=e?e.d:[],tv=e&&e.v||{};
const tr=TR.map(([k,ic,,u])=>{const g=S.g[k],x=tv[k]||0;return `<div class="tr${g&&x>=g?' hit':''}" data-k="${k}"><b>${ic}</b><div class="tb" data-a="goal"><i style="width:${g?Math.min(100,100*x/g):0}%"></i><span>${x}${g?'/'+g:''} ${u}</span></div><button data-a="tm">−</button><button data-a="tp">+</button></div>`}).join('');
const card=s=>`<section data-s="${s.id}"><h2>${ed?'<i class="sh">≡</i><input data-sn value="'+esc(s.n)+'">':esc(s.n)}</h2>`
+(s.k?tr:'<div class="list">'+s.t.map(t=>ed?`<div class="row" data-t="${t.id}"><i class="h">≡</i><input value="${esc(t.n)}"><button class="x" data-a="del">✕</button></div>`
:`<div class="row${dn.includes(t.id)?' done':''}" data-t="${t.id}"><b class="box"></b><span>${esc(t.n)}</span></div>`).join('')+'</div>'+(ed?'<button data-a="add">+ Task</button>':''))
+(ed?'<button data-a="delsec">Delete section</button>':'')+'</section>';
return `<div class="tools"><button data-a="edit">${ed?'Done':'Edit'}</button>${ed?'<button data-a="addsec">+ Section</button>':'<button data-a="reset">Reset all</button>'}</div><div class="grid">${S.s.map(card).join('')}</div><div class="card" data-v="hero"><b>🔥 ${days()} day streak</b> · ${NM2[tier(days())]} ›</div>`}
function hist(){const f=new Date(),a=[];
if(hm=='w'){f.setDate(f.getDate()-((f.getDay()+6)%7)+off*7);for(let i=0;i<7;i++){const d=new Date(f);d.setDate(f.getDate()+i);a.push(d)}}
else{f.setDate(1);f.setMonth(f.getMonth()+off);for(let i=1,n=new Date(f.getFullYear(),f.getMonth()+1,0).getDate();i<=n;i++)a.push(new Date(f.getFullYear(),f.getMonth(),i))}
const P=a.map(d=>pct(key(d))),bw=hm=='w'?46:11,W=a.length*bw,tr=a.filter(d=>S.d[key(d)]).length,sum=P.reduce((x,y)=>x+y,0);
let g=`<svg viewBox="0 0 ${W} 135" class="ch">`+[0,50,100].map(y=>`<line x1="0" x2="${W}" y1="${115-y}" y2="${115-y}" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="3"/>`).join('');
a.forEach((d,i)=>{const x=i*bw,p=P[i];g+=`<rect x="${x+bw*.15}" y="${115-p}" width="${bw*.7}" height="${p}" rx="2" fill="currentColor" opacity="${key(d)==tk()?.9:.25}"/>`;
if(hm=='w'||i%5==0)g+=`<text x="${x+bw/2}" y="130" font-size="${hm=='w'?11:8}" text-anchor="middle" fill="currentColor">${hm=='w'?d.toLocaleDateString(undefined,{weekday:'narrow'})+d.getDate():d.getDate()}</text>`});
g+=`<polyline fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" points="${P.map((p,i)=>(i*bw+bw/2)+','+(115-p)).join(' ')}"/></svg>`;
return `<div class="seg"><button data-a="hw" class="${hm=='w'?'on':''}">Week</button><button data-a="hm" class="${hm=='m'?'on':''}">Month</button></div>`
+nav(hm=='w'?'Week of '+f.toLocaleDateString(undefined,{day:'numeric',month:'short'}):f.toLocaleDateString(undefined,{month:'long',year:'numeric'}))
+`<div class="card">${g}</div><div class="stats"><div><b>${tr?Math.round(sum/tr):0}%</b><small>average</small></div><div><b>${P.filter(x=>x>=100).length}</b><small>perfect days</small></div><div><b>${tr}</b><small>days tracked</small></div></div>`}
function hero(){const n=days(),t=tier(n),x=xp(),L=lv(x),lo=40*(L-1)**2,hi=40*L*L,nx=TI.find(z=>z>n);
return `<div class="stage">${av(L,t)}<b>${NM2[t]} · Lv ${L}</b><div class="bar"><i style="width:${100*(x-lo)/(hi-lo)}%"></i></div><small>${x} XP · ${hi-x} to next level</small></div>`
+`<div class="card"><small>NOFAP STREAK</small><div class="big">${n}<small> days</small></div><p>${nx?nx-n+' days to '+NM[TI.indexOf(nx)]:'Final form reached'} · Best ${Math.max(S.st.best,n)}</p>`
+`<label><small>Start date</small><input type="date" id="sd" value="${S.st.start}"></label><div class="tools"><button data-a="rel">Log relapse</button></div>`
+`<div class="bd">${TI.map((z,i)=>n>=z?`<span style="background:${AC[i+1]};color:#000;border-color:#000">★ ${z}d ${NM[i]}</span>`:`<span class="lk">🔒 ${z}d ${NM[i]}</span>`).join('')}</div></div>`
+`<div class="card"><small>RELAPSE LOG</small>${S.st.log.map((r,i)=>`<div class="lg" data-a="note" data-i="${i}"><b>${r.d}</b> · after ${r.s} days<p>${esc(r.n)||'Tap to add a note'}</p></div>`).reverse().join('')||'<p class="sum">No relapses logged.</p>'}</div>`}
const nl=()=>S.n.filter(n=>(n.t+n.b).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>b.u-a.u)
.map(n=>`<div class="nt" data-n="${n.id}"><b>${n.tr?'🏋 ':''}${esc(n.t)||'Untitled'}</b> <small>${n.d}</small><p>${esc(n.b)}</p></div>`).join('')||'<p class="sum">No notes yet.</p>';
function notes(){const n=S.n.find(x=>x.id==nid);
if(n)return `<div class="tools"><button data-a="nb">‹ Back</button><button data-a="tn">${n.tr?'✓ Training day':'Training day?'}</button><button data-a="nd">Delete</button></div><input class="ti" id="nt" value="${esc(n.t)}" placeholder="Title"><textarea id="nb" placeholder="Write here…">${esc(n.b)}</textarea>`;
const T=new Set(S.n.filter(x=>x.tr).map(x=>x.d)),m=tk().slice(0,7);
return `<div class="card"><small>TRAINING · ${[...T].filter(k=>k.startsWith(m)).length} days this month</small><div class="dots">${[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return `<i class="${T.has(key(d))?'on':''}">${d.toLocaleDateString(undefined,{weekday:'narrow'})}</i>`}).join('')}</div></div>`
+`<div class="tools"><button data-a="nn">+ New note</button></div><input id="q" placeholder="Search notes" value="${esc(q)}"><div id="nl">${nl()}</div>`}
function render(){head();const m=$('#main'),sc=m.scrollTop;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==v));
m.className=ed?'ed':'';m.innerHTML={today,hist,hero,notes}[v]();m.scrollTop=sc}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-v],.row,.nt');if(!b)return;
if(b.dataset.v){v=b.dataset.v;off=0;ed=false;nid=null;render();$('#main').scrollTop=0;return}
if(b.matches('.nt')){nid=b.dataset.n;return render()}
const a=b.dataset.a,sec=b.closest('section'),s=sec&&S.s.find(x=>x.id==sec.dataset.s),tr=b.closest('.tr'),k=tr&&tr.dataset.k,nt=S.n.find(x=>x.id==nid);
if(!a){if(!ed&&b.matches('.row')){const L0=lv(xp()),e2=ent(tk()),id=b.dataset.t,i=e2.d.indexOf(id);i<0?e2.d.push(id):e2.d.splice(i,1);
b.classList.toggle('done');save();head();const L1=lv(xp());if(L1>L0)toast('Level up! Lv '+L1);else if(i<0&&e2.d.length==total())toast('Day complete 🔥')}return}
if(a=='edit'){ed=!ed;return render()}
if(a=='reset'){if(confirm("Clear all of today's checkmarks?")){delete S.d[tk()];save();render()}return}
if(a=='prev'||a=='next'){off+=a=='next'?1:-1;return render()}
if(a=='hw'||a=='hm'){hm=a=='hw'?'w':'m';off=0;return render()}
if(a=='addsec'){S.s.push({id:uid(),n:'New section',t:[]});save();return render()}
if(a=='delsec'){if(confirm('Delete this section?')){S.s=S.s.filter(x=>x!=s);save();render()}return}
if(a=='del'){s.t=s.t.filter(t=>t.id!=b.closest('.row').dataset.t);save();return render()}
if(a=='add'){s.t.push({id:uid(),n:''});save();render();const r=document.querySelectorAll(`[data-s="${s.id}"] .row input`);r[r.length-1].focus();return}
if(a=='tp'||a=='tm'){const st=TR.find(t=>t[0]==k)[4],e2=ent(tk()),o=(e2.v=e2.v||{})[k]||0;e2.v[k]=Math.max(0,o+(a=='tp'?st:-st));save();render();
if(S.g[k]&&o<S.g[k]&&e2.v[k]>=S.g[k])toast('Goal hit! +25 XP');return}
if(a=='goal'){const n=parseFloat(prompt('Daily goal (0 = none)',S.g[k]));if(!isNaN(n)){S.g[k]=n;save();render()}return}
if(a=='rel'){const n=prompt('Log a relapse. What happened? (optional note)');if(n===null)return;const c=days();
S.st.best=Math.max(S.st.best,c);S.st.log.push({d:tk(),n:n.trim(),s:c});S.st.start=tk();save();render();toast('Logged. Streak restarted.');return}
if(a=='note'){const r=S.st.log[b.dataset.i],n=prompt('Note',r.n);if(n!==null){r.n=n;save();render()}return}
if(a=='nn'){const n={id:uid(),t:'',b:'',d:tk(),tr:false,u:Date.now()};S.n.push(n);nid=n.id;save();render();$('#nt').focus();return}
if(a=='nb'){nid=null;return render()}
if(a=='tn'){nt.tr=!nt.tr;save();return render()}
if(a=='nd'){if(confirm('Delete this note?')){S.n=S.n.filter(x=>x!=nt);nid=null;save();render()}}});
document.addEventListener('input',e=>{const i=e.target;
if(i.id=='nt'||i.id=='nb'){const n=S.n.find(x=>x.id==nid);if(i.id=='nt')n.t=i.value;else n.b=i.value;n.u=Date.now();save();return}
if(i.id=='q'){q=i.value;$('#nl').innerHTML=nl();return}
const sec=i.closest('section');if(!sec)return;const s=S.s.find(x=>x.id==sec.dataset.s);
if(i.hasAttribute('data-sn'))s.n=i.value;else s.t.find(t=>t.id==i.closest('.row').dataset.t).n=i.value;save()});
document.addEventListener('change',e=>{if(e.target.id=='sd'&&e.target.value){S.st.start=e.target.value;save();render()}});
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.h,.sh');if(!h)return;e.preventDefault();
kd=h.matches('.sh')?'section':'.row';drag=h.closest(kd);y0=e.clientY;sc0=$('#main').scrollTop;drag.classList.add('drag');h.setPointerCapture(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!drag)return;const m=$('#main'),mr=m.getBoundingClientRect();
if(e.clientY<mr.top+60)m.scrollTop-=10;else if(e.clientY>mr.bottom-60)m.scrollTop+=10;
drag.style.transform=`translateY(${e.clientY-y0+m.scrollTop-sc0}px)`;
document.querySelectorAll('.ot,.ob').forEach(x=>x.classList.remove('ot','ob'));tg=null;
for(const r of document.querySelectorAll(kd)){if(r==drag)continue;const q2=r.getBoundingClientRect();
if(e.clientY>=q2.top&&e.clientY<=q2.bottom){bf=e.clientY<q2.top+q2.height/2;tg=r;r.classList.add(bf?'ot':'ob');break}}});
function end(){if(!drag)return;
if(tg){if(kd=='section'){const[m]=S.s.splice(S.s.findIndex(x=>x.id==drag.dataset.s),1),j=S.s.findIndex(x=>x.id==tg.dataset.s);S.s.splice(j+(bf?0:1),0,m)}
else{const id=drag.dataset.t;let t;S.s.forEach(s=>{const i=s.t.findIndex(x=>x.id==id);if(i>=0)t=s.t.splice(i,1)[0]});
const s2=S.s.find(s=>s.id==tg.closest('section').dataset.s);s2.t.splice(s2.t.findIndex(x=>x.id==tg.dataset.t)+(bf?0:1),0,t)}save()}
drag=tg=null;render()}
document.addEventListener('pointerup',end);
document.addEventListener('pointercancel',()=>{tg=null;end()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!ed&&!drag&&v!='notes')render()});
render();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js'));
