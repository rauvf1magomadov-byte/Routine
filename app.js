const K='routine-v1',$=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,8);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const tk=()=>key(new Date()),dd=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c)};
const def=[['Modlitby',['Fajr','Dhuhr','Asr','Maghrib','Isha']],['Práce',['$TAV','Elite','Mas. 1','Mas. 2','Wolt']],
['Úklid',['Masérna','Pokoj','Písek','Prádlo','Kuchyně','Prach','Vysát']],
['Self care',['Bůčo | Kafe | Voda | Záchod','Inter-oral face pulling','Kompenzačky','Zuby + oil pulling','Sprcha','Outfit','Gym']],
['Grooming',['Vousy – neděle','Nehty – čtvrtek','Vlasy – úterý','Obočí','Podpaží']]];
const TR=[['w','💧','Water','ml'],['j','🔥','Joints','x'],['p','🍗','Protein','g'],['m','$','Earned','Kč']];
const TI=[7,14,21,50,70,90],NM=['Spark','Focus','Warrior','Elite','Legend','Ascended'],NM2=['Rookie',...NM];
const AC=['','#eaeaea','#ffe14d','#ffb300','#46b4ff','#b36bff','#fff3b0'],DW=['Su','Mo','Tu','We','Th','Fr','Sa'];
const SN=['Skinny Rookie','Newcomer','Trainee','Sparring Partner','Gym Regular','Fighter','Brawler','Bruiser','Challenger','Contender','Striker','Grappler','Enforcer','Gladiator','Warrior','Veteran','Champion','Destroyer','Dominator','Titan','Juggernaut','Warlord','Overlord','Conqueror','Legend','Myth','Demigod','Titan King','Immortal','Ascendant'];
let S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=S||{s:def.map(([n,t])=>({id:uid(),n,t:t.map(x=>({id:uid(),n:x}))})),d:{}};
S.g=Object.assign({w:3000,j:10,p:150,m:0},S.g);S.set=Object.assign({w:500,j:1,p:10,m:500},S.set);
S.n=S.n||[];S.st=S.st||{start:tk(),best:0,log:[]};S.fin=S.fin||{};
S.el=S.el||{items:['Follow ups','Reporty','Reschedule','Reach out IG','Reachout LinkedIn','Review ask','Review post','Lead Generation'].map(t=>({id:uid(),t})),days:{}};
if(!S.s.some(s=>s.k)){const i=S.s.findIndex(s=>s.n=='Grooming'),t={id:uid(),n:'Trackers',k:1,t:[]};i<0?S.s.push(t):S.s.splice(i,0,t)}
S.s.forEach(s=>s.t.forEach(t=>{if(t.r!==undefined)return;const n=t.n.toLowerCase();
t.r=n.startsWith('vousy')?{w:[0]}:/^(nehty|vlasy)/.test(n)?{w:[4]}:n.startsWith('podpa')?{e:40}:null;
if(t.r)t.n=t.n.split(' – ')[0];t.p=n=='$tav'?'fin':n=='elite'?'crm':null}));
let v='today',ed=false,off=0,hm='w',nid=null,q='',eo=0,fm=tk().slice(0,7),drag,kd,tg,bf,y0,sc0,tt;const PW={};
const mk=(m,d)=>{const[y,o]=m.split('-');return key(new Date(y,o-1+d,1)).slice(0,7)};
const addD=(k,n)=>{const d=dd(k);d.setDate(d.getDate()+n);return key(d)},diff=(a,b)=>Math.round((dd(b)-dd(a))/864e5);
const lastDone=id=>{let m='';for(const k in S.d)if(S.d[k].d.includes(id)&&k>m)m=k;return m};
function vis(t,k){const r=t.r;if(!r)return true;const e=S.d[k];if(e&&e.d.includes(t.id))return true;if(r.w)return r.w.includes(dd(k).getDay());const l=lastDone(t.id);return !l||diff(l,k)>=r.e}
const total=()=>S.s.reduce((a,s)=>a+s.t.filter(t=>vis(t,tk())).length,0);
const ent=k=>S.d[k]||(S.d[k]={d:[],t:0}),tv=()=>(S.d[tk()]||{}).v||{};
const eday=()=>{const k=addD(tk(),eo);return S.el.days[k]||(S.el.days[k]={c:[],n:{}})};
const pct=k=>{const e=S.d[k];return e&&e.t?Math.min(100,Math.round(100*e.d.length/e.t)):0};
const days=()=>Math.max(0,Math.round((dd(tk())-dd(S.st.start))/864e5)),tier=n=>TI.filter(x=>n>=x).length;
function xp(){let x=0;for(const k in S.d){const e=S.d[k];x+=e.d.length*10;['w','p'].forEach(i=>{if(e.v&&S.g[i]&&e.v[i]>=S.g[i])x+=25})}return x}
const lv=x=>1+Math.floor(Math.sqrt(x/40));
function save(){const e=S.d[tk()],ids=new Set(S.s.flatMap(s=>s.t.map(t=>t.id)));
if(e){e.d=e.d.filter(i=>ids.has(i));e.t=total()}localStorage.setItem(K,JSON.stringify(S))}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1900)}
function head(){const e=S.d[tk()],n=e?e.d.length:0,t=total(),p=t?Math.min(100,Math.round(100*n/t)):0;
$('#date').textContent=new Date().toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'numeric'});
$('#pct').textContent=`Lv ${lv(xp())} · ${n}/${t} · ${p}%`;$('#fill').style.width=p+'%'}
function wexp(){const n=new Date(),h=Math.max(0,Math.min(16,n.getHours()+n.getMinutes()/60-7)),x=Math.round(h*25)*10;return S.g.w?Math.min(S.g.w,x):x}
const rl=t=>t.r?(t.r.w?t.r.w.map(i=>DW[i]).join(' '):'/'+t.r.e+'d'):'';
const cd=n=>new Date(n.c||dd(n.d)).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
const nav=(t,p='prev',n='next')=>`<div class="nv"><button data-a="${p}">‹</button><b>${t}</b><button data-a="${n}">›</button></div>`;
function occ(k){const T=tk(),o=[];S.s.forEach(s=>s.t.forEach(t=>{const r=t.r;if(!r)return;const dn=!!(S.d[k]&&S.d[k].d.includes(t.id));let due=false;
if(k>=T){if(r.w)due=r.w.includes(dd(k).getDay());else{const l=lastDone(t.id),b0=l?addD(l,r.e):T,b=b0>T?b0:T,x=diff(b,k);due=x>=0&&x%r.e==0}}
if(dn||due)o.push({n:t.n,done:dn})}));return o}
function plan(f){f.setDate(1);f.setMonth(f.getMonth()+off);let c='';for(let i=0;i<(f.getDay()+6)%7;i++)c+='<div></div>';
for(let d=1,n=new Date(f.getFullYear(),f.getMonth()+1,0).getDate();d<=n;d++){const k=key(new Date(f.getFullYear(),f.getMonth(),d));
c+=`<div class="c${k==tk()?' now':''}"><b>${d}</b>${occ(k).map(o=>`<small class="${o.done?'dn':''}">${esc(o.n.slice(0,5))}</small>`).join('')}</div>`}
return `<div class="seg"><button data-a="hw">Week</button><button data-a="hm">Month</button><button data-a="hp" class="on">Plan</button></div>`+nav(f.toLocaleDateString(undefined,{month:'long',year:'numeric'}))+'<div class="cal">'+'MTWTFSS'.split('').map(x=>`<small>${x}</small>`).join('')+c+'</div>'}
function av(s,t){const m=(s-1)/29,c=AC[t],hr=t>=2?c:'#24150e',sk='#d49a6a',sd='#a8693f',sw=24+34*m,ww=15+9*m,th=7+11*m,X=100-sw,Y=100+sw,b=[-4,0,3,3,4,5,5][t];
let p='';if(t){const n=5+t*2;for(let i=0;i<n*2;i++){const r=i%2?.8:1+.1*(i%3),g=i*Math.PI/n;p+=(100+95*r*Math.sin(g)).toFixed(0)+','+(135-120*r*Math.cos(g)).toFixed(0)+' '}}
const arm=g=>{const sx=100+g*sw,ex=100+g*(sw+8+6*m),fx=100+g*sw*.55;
return `<path d="M${sx} 118L${ex} 164L${fx} 114" fill="none" stroke="${sk}" stroke-width="${th}" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${(sx+ex)/2}" cy="141" rx="${2+8*m}" ry="${8+10*m}" fill="${sd}" opacity=".35"/><circle cx="${fx}" cy="114" r="${th*.7+(s>=5?4:0)}" fill="${s>=8?'#d11':s>=5?'#eee':sk}"/>`};
const lg=g=>`<rect x="${100+g*ww*.55-(6+4*m)}" y="208" width="${12+8*m}" height="28" fill="${sk}"/><rect x="${100+g*ww*.55-(8+4*m)}" y="232" width="${16+8*m}" height="8" rx="3" fill="#111"/>`;
return `<svg viewBox="0 0 200 240"><defs><radialGradient id="ag"><stop offset="0" stop-color="${c||'#fff'}" stop-opacity=".8"/><stop offset="1" stop-color="${c||'#fff'}" stop-opacity="0"/></radialGradient></defs>`
+(t?`<g class="au"><ellipse cx="100" cy="130" rx="100" ry="125" fill="url(#ag)"/><polygon points="${p}" fill="${c}" opacity=".5"/></g>`:'')
+(s>=22?`<path d="M${X} 108L${Y} 108L${Y+16} 222L${X-16} 222Z" fill="#8a0000"/>`:'')
+lg(-1)+lg(1)
+`<polygon points="${X},112 ${Y},112 ${100+ww},204 ${100-ww},204" fill="${sk}"/>`
+[-1,1].map(g=>`<ellipse cx="${100+g*sw*.42}" cy="132" rx="${sw*.4}" ry="${8+7*m}" fill="${sd}" opacity="${.15+.4*m}"/><circle cx="${100+g*sw}" cy="116" r="${th*.8}" fill="${sk}"/>`).join('')
+`<path d="M${100-sw*.6} 132Q100 138 ${100+sw*.6} 132M${100-sw*.55} 142Q100 148 ${100+sw*.55} 142M${100-sw*.5} 152Q100 158 ${100+sw*.5} 152" fill="none" stroke="${sd}" stroke-width="1.5" opacity="${Math.max(0,.8-m*3)}"/>`
+`<path d="M100 146V200M${100-ww*.6} 160H${100+ww*.6}M${100-ww*.6} 175H${100+ww*.6}M${100-ww*.6} 189H${100+ww*.6}" stroke="${sd}" stroke-width="2" opacity="${Math.max(0,m*1.3-.2)}"/>`
+`<path d="M${100-ww-5} 198H${100+ww+5}L${100+ww+12} 222H103L100 212L97 222H${100-ww-12}Z" fill="#161616"/><rect x="${100-ww-5}" y="198" width="${2*ww+10}" height="7" fill="${s>=14?'#d4a017':'#555'}"/>`
+(s>=18?[-1,1].map(g=>`<polygon points="${100+g*sw},104 ${100+g*(sw+11)},92 ${100+g*(sw+4)},118" fill="#d4a017"/>`).join(''):'')
+arm(-1)+arm(1)
+`<rect x="${100-4-3*m}" y="96" width="${8+6*m}" height="20" fill="${sk}"/><ellipse cx="100" cy="78" rx="26" ry="30" fill="${sk}"/>`
+[[78,54,13],[92,46,14],[108,46,14],[122,54,13],[72,68,10],[128,68,10],[100,42,13],[84,50,12],[116,50,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${hr}"/>`).join('')
+(s>=3?'<rect x="73" y="52" width="54" height="7" rx="3" fill="#e00"/>':'')+(s>=26?'<polygon points="76,48 82,32 91,45 100,28 109,45 118,32 124,48" fill="#ffd54a"/>':'')
+`<ellipse cx="89" cy="78" rx="5" ry="3.5" fill="#fff"/><ellipse cx="111" cy="78" rx="5" ry="3.5" fill="#fff"/><circle cx="89" cy="78" r="2.6" fill="${t>=4?c:'#222'}"/><circle cx="111" cy="78" r="2.6" fill="${t>=4?c:'#222'}"/>`
+`<path d="M82 ${68-b}L95 ${68+b}M118 ${68-b}L105 ${68+b}" stroke="#1a0f0a" stroke-width="3.5" stroke-linecap="round"/>`
+`<path d="M89 90Q100 85 111 90" fill="none" stroke="#24150e" stroke-width="4"/><path d="M90 103Q100 116 110 103Q100 107 90 103Z" fill="#24150e" stroke="#24150e" stroke-width="2"/>`
+`<path d="${t>=5?'M91 95Q100 108 109 95Z':t>=3?'M92 96Q100 103 108 96':t>=1?'M93 98H107':'M93 100Q100 95 107 100'}" fill="${t>=5?'#fff':'none'}" stroke="#5a2a1a" stroke-width="2"/></svg>`}
function today(){const e=S.d[tk()],dn=e?e.d:[],vv=tv(),T=tk();
const tr=TR.map(([k,ic,,u])=>{const g=S.g[k],x=vv[k]||0;return `<div class="tr${g&&x>=g&&k!='j'?' hit':''}" data-k="${k}"><b>${ic}</b><div class="tb"><i style="width:${g?Math.min(100,100*x/g):0}%"></i><span>${x}${g?'/'+g:''} ${u}</span></div><button data-a="tm">−</button><button data-a="tp">+</button></div>`}).join('');
const row=t=>ed?`<div class="row" data-t="${t.id}"><i class="h">≡</i><input value="${esc(t.n)}"><small>${rl(t)}</small><button class="x" data-a="rep">↻</button><button class="x" data-a="del">✕</button></div>`
:vis(t,T)?`<div class="row${dn.includes(t.id)?' done':''}" data-t="${t.id}"><b class="box"></b><span>${esc(t.n)}</span>${t.p?'<button class="x" data-a="go">›</button>':''}</div>`:'';
const card=s=>`<section data-s="${s.id}"><h2${s.k&&!ed?' data-v="trk"':''}>${ed?'<i class="sh">≡</i><input data-sn value="'+esc(s.n)+'">':esc(s.n)+(s.k?' ›':'')}</h2>`
+(s.k?tr:'<div class="list">'+s.t.map(row).join('')+'</div>'+(ed?'<button data-a="add">+ Task</button>':''))
+(ed?'<button data-a="delsec">Delete section</button>':'')+'</section>';
return `<div class="tools"><button data-a="edit">${ed?'Done':'Edit'}</button>${ed?'<button data-a="addsec">+ Section</button>':'<button data-a="reset">Reset all</button>'}</div><div class="grid">${S.s.map(card).join('')}</div><div class="card" data-v="hero"><b>🔥 ${days()} day streak</b> · ${NM2[tier(days())]} ›</div>`}
function trk(){const V=tv(),n=new Date(),w=V.w||0,W=S.g.w,E=wexp(),gap=E-w,bar=(id,p,c)=>`<i class="${c}" data-id="${id}" data-w="${p}" style="width:${PW[id]||0}%"></i>`,
btn=k=>`<div class="tools"><button data-a="tm" data-k="${k}">− ${S.set[k]}</button><button data-a="tp" data-k="${k}">+ ${S.set[k]}</button></div>`;
let h=`<div class="tools"><button data-v="today">‹ Back</button><button data-v="set">⚙ Settings</button></div>`
+`<div class="card"><b>💧 Water</b><div class="big">${w}<small> / ${W} ml</small></div><div class="wt">${bar('wg',W?100*E/W:0,'wg')}${bar('wf',W?Math.min(100,100*w/W):0,'wf')}</div>`
+`<p>${gap>0?`<b>${gap} ml behind</b> · should be ${E} ml by ${n.getHours()}:${String(n.getMinutes()).padStart(2,'0')}`:`<b>${-gap} ml ahead</b> of schedule ✓`}</p>${btn('w')}</div>`;
TR.slice(1).forEach(([k,ic,nm,u])=>{const x=V[k]||0,g=S.g[k];h+=`<div class="card"><b>${ic} ${nm}</b><div class="big">${x}<small>${g?' / '+g:''} ${u}</small></div>${g?`<div class="wt">${bar('b'+k,Math.min(100,100*x/g),'wf')}</div>`:''}${btn(k)}</div>`});
return h}
const set=()=>`<div class="tools"><button data-v="today">‹ Back</button></div>`+TR.map(([k,ic,nm,u])=>`<div class="card"><b>${ic} ${nm}</b><label><small>Each tap adds / subtracts (${u})</small><input type="number" inputmode="decimal" data-sk="${k}" value="${S.set[k]}"></label><label><small>Daily goal${k=='j'?' / max':''} (0 = none)</small><input type="number" inputmode="decimal" data-gk="${k}" value="${S.g[k]}"></label></div>`).join('');
function fsum(){const F=S.fin[fm]||{},sm=(G,c)=>(G[c]||[]).reduce((a,r)=>a+(r&&+r.a||0),0),I=sm(F,'i'),O=sm(F,'o'),D=I-O,mx=Math.max(I,O,1);
const M=[...Array(6)].map((_,j)=>{const m=mk(fm,j-5),G=S.fin[m]||{};return[m,sm(G,'i'),sm(G,'o')]}),top=Math.max(1,...M.flatMap(x=>[x[1],x[2]]));
return `<div class="card"><div class="fg"><b>${I} Kč</b><b>${O} Kč</b></div><small>Celkem příjem · celkem odvody</small></div><div class="card"><small>ROZDÍL</small><div class="big">${D>=0?'+':''}${D}<small> Kč</small></div>`
+`<p>${D>=0?'✓ Doing good: you keep '+Math.round(100*D/Math.max(I,1))+'% of income':'✗ Expenses are higher than income'}</p>`
+`<div class="wt"><i class="wf" style="width:${100*I/mx}%"></i></div><div class="wt"><i class="wf" style="width:${100*O/mx}%;opacity:.35"></i></div><small>solid = příjem · light = odvody</small>`
+`<svg viewBox="0 0 240 110" class="ch">`+M.map(([m,i,o],j)=>`<rect x="${j*40+4}" y="${90-80*i/top}" width="14" height="${80*i/top}" fill="currentColor"/><rect x="${j*40+20}" y="${90-80*o/top}" width="14" height="${80*o/top}" fill="currentColor" opacity=".3"/><text x="${j*40+19}" y="104" font-size="9" text-anchor="middle" fill="currentColor">${m.slice(5)}</text>`).join('')+'</svg></div>'}
function fin(){const F=S.fin[fm]||{i:[],o:[]},cell=(c,i)=>{const r=(F[c]||[])[i]||{n:'',a:''};return `<div class="fr"><input data-f="${c}" data-i="${i}" data-p="n" value="${esc(r.n)}"><input data-f="${c}" data-i="${i}" data-p="a" type="number" inputmode="decimal" value="${esc(r.a)}"></div>`};
let g='';for(let i=0;i<10;i++)g+=cell('i',i)+cell('o',i);
return `<div class="tools"><button data-v="today">‹ Back</button></div>`+nav(dd(fm+'-01').toLocaleDateString(undefined,{month:'long',year:'numeric'}),'fp','fn')+`<div class="card"><div class="fg"><b>Příjem</b><b>Odvody</b>${g}</div></div><div id="fs">${fsum()}</div>`}
function crm(){const k=addD(tk(),eo),D=S.el.days[k]||{c:[],n:{}},c=D.c;
return `<div class="tools"><button data-v="today">‹ Back</button><button data-a="edit">${ed?'Done':'Edit'}</button></div>`+nav(dd(k).toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long',year:'numeric'}),'ep','en')
+`<div class="card crm"><b>Elite · ${c.filter(x=>S.el.items.some(i=>i.id==x)).length}/${S.el.items.length}</b><div class="list">`
+S.el.items.map(t=>ed?`<div class="row" data-t="${t.id}"><i class="h">≡</i><input data-ei="${t.id}" value="${esc(t.t)}"><button class="x" data-a="edl">✕</button></div>`
:`<div class="ew"><div class="row${c.includes(t.id)?' done':''}" data-t="${t.id}"><b class="box"></b><span>${esc(t.t)}</span></div><input data-en="${t.id}" placeholder="Notes…" value="${esc(D.n[t.id]||'')}"></div>`).join('')
+'</div>'+(ed?'<button data-a="ead">+ Task</button>':'')+'</div>'}
function hist(){const f=new Date(),a=[];if(hm=='p')return plan(f);
if(hm=='w'){f.setDate(f.getDate()-((f.getDay()+6)%7)+off*7);for(let i=0;i<7;i++){const d=new Date(f);d.setDate(f.getDate()+i);a.push(d)}}
else{f.setDate(1);f.setMonth(f.getMonth()+off);for(let i=1,n=new Date(f.getFullYear(),f.getMonth()+1,0).getDate();i<=n;i++)a.push(new Date(f.getFullYear(),f.getMonth(),i))}
const P=a.map(d=>pct(key(d))),bw=hm=='w'?46:11,W=a.length*bw,tr=a.filter(d=>S.d[key(d)]).length,sum=P.reduce((x,y)=>x+y,0);
let g=`<svg viewBox="0 0 ${W} 135" class="ch">`+[0,50,100].map(y=>`<line x1="0" x2="${W}" y1="${115-y}" y2="${115-y}" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="3"/>`).join('');
a.forEach((d,i)=>{const x=i*bw,p=P[i];g+=`<rect x="${x+bw*.15}" y="${115-p}" width="${bw*.7}" height="${p}" rx="2" fill="currentColor" opacity="${key(d)==tk()?.9:.25}"/>`;
if(hm=='w'||i%5==0)g+=`<text x="${x+bw/2}" y="130" font-size="${hm=='w'?11:8}" text-anchor="middle" fill="currentColor">${hm=='w'?d.toLocaleDateString(undefined,{weekday:'narrow'})+d.getDate():d.getDate()}</text>`});
g+=`<polyline fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" points="${P.map((p,i)=>(i*bw+bw/2)+','+(115-p)).join(' ')}"/></svg>`;
return `<div class="seg"><button data-a="hw" class="${hm=='w'?'on':''}">Week</button><button data-a="hm" class="${hm=='m'?'on':''}">Month</button><button data-a="hp">Plan</button></div>`
+nav(hm=='w'?'Week of '+f.toLocaleDateString(undefined,{day:'numeric',month:'short'}):f.toLocaleDateString(undefined,{month:'long',year:'numeric'}))
+`<div class="card">${g}</div><div class="stats"><div><b>${tr?Math.round(sum/tr):0}%</b><small>average</small></div><div><b>${P.filter(x=>x>=100).length}</b><small>perfect days</small></div><div><b>${tr}</b><small>days tracked</small></div></div>`}
function hero(){const n=days(),t=tier(n),x=xp(),L=lv(x),lo=40*(L-1)**2,hi=40*L*L,nx=TI.find(z=>z>n);
return `<div class="stage">${av(Math.min(L,30),t)}<button class="nbk" data-v="notes">📓 Notes</button><b>${SN[Math.min(L,30)-1]} · Stage ${Math.min(L,30)}/30</b><div class="bar"><i style="width:${100*(x-lo)/(hi-lo)}%"></i></div><small>${NM2[t]} aura · next: ${SN[Math.min(L,30)]||'max'} · ${hi-x} XP to go</small></div>`
+`<div class="card"><small>NOFAP STREAK</small><div class="big">${n}<small> days</small></div><p>${nx?nx-n+' days to '+NM[TI.indexOf(nx)]:'Final form reached'} · Best ${Math.max(S.st.best,n)}</p>`
+`<label><small>Start date</small><input type="date" id="sd" value="${S.st.start}"></label><div class="tools"><button data-a="rel">Log relapse</button></div>`
+`<div class="bd">${TI.map((z,i)=>n>=z?`<span style="background:${AC[i+1]};color:#000;border-color:#000">★ ${z}d ${NM[i]}</span>`:`<span class="lk">🔒 ${z}d ${NM[i]}</span>`).join('')}</div></div>`
+`<div class="card"><small>RELAPSE LOG</small>${S.st.log.map((r,i)=>`<div class="lg" data-a="note" data-i="${i}"><b>${r.d}</b> · after ${r.s} days<p>${esc(r.n)||'Tap to add a note'}</p></div>`).reverse().join('')||'<p class="sum">No relapses logged.</p>'}</div>`}
const nl=()=>S.n.filter(n=>(n.t+n.b).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>b.u-a.u)
.map(n=>`<div class="nt" data-n="${n.id}"><b>${n.tr?'🏋 ':''}${esc(n.t)||'Untitled'}</b> <small>${cd(n)}</small><p>${esc(n.b)}</p></div>`).join('')||'<p class="sum">No notes yet.</p>';
function notes(){const n=S.n.find(x=>x.id==nid);
if(n)return `<div class="tools"><button data-a="nb">‹ Back</button><button data-a="tn">${n.tr?'✓ Training day':'Training day?'}</button><button data-a="nd">Delete</button></div><small>Created ${cd(n)}</small><input class="ti" id="nt" value="${esc(n.t)}" placeholder="Title"><textarea id="nb" placeholder="Write here…">${esc(n.b)}</textarea>`;
const T=new Set(S.n.filter(x=>x.tr).map(x=>x.d)),m=tk().slice(0,7);
return `<div class="card"><small>TRAINING · ${[...T].filter(k=>k.startsWith(m)).length} days this month</small><div class="dots">${[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return `<i class="${T.has(key(d))?'on':''}">${d.toLocaleDateString(undefined,{weekday:'narrow'})}</i>`}).join('')}</div></div>`
+`<div class="tools"><button data-a="nn">+ New note</button></div><input id="q" placeholder="Search notes" value="${esc(q)}"><div id="nl">${nl()}</div>`}
function render(){head();const m=$('#main'),sc=m.scrollTop,pv=({trk:'today',set:'today',fin:'today',crm:'today'})[v]||v;
document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==pv));
m.className=ed?'ed':'';m.innerHTML={today,hist,hero,notes,trk,set,fin,crm}[v]();m.scrollTop=sc;
document.querySelectorAll('[data-w]').forEach(el=>requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.width=el.dataset.w+'%';PW[el.dataset.id]=+el.dataset.w})))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-v],.row,.nt');if(!b)return;
if(b.dataset.v){v=b.dataset.v;off=0;ed=false;nid=null;render();$('#main').scrollTop=0;return}
if(b.matches('.nt')){nid=b.dataset.n;return render()}
const a=b.dataset.a,sec=b.closest('section'),s=sec&&S.s.find(x=>x.id==sec.dataset.s),tr=b.closest('.tr'),k=b.dataset.k||(tr&&tr.dataset.k),nt=S.n.find(x=>x.id==nid);
if(!a){if(!ed&&b.matches('.row')){if(b.closest('.crm')){const D=eday(),id=b.dataset.t,i=D.c.indexOf(id);i<0?D.c.push(id):D.c.splice(i,1);save();b.classList.toggle('done');return}const L0=lv(xp()),e2=ent(tk()),id=b.dataset.t,i=e2.d.indexOf(id);i<0?e2.d.push(id):e2.d.splice(i,1);
b.classList.toggle('done');save();head();const L1=lv(xp());if(L1>L0)toast('Stage up! '+SN[Math.min(L1,30)-1]);else if(i<0&&e2.d.length==total())toast('Day complete 🔥')}return}
if(a=='fp'||a=='fn'){fm=mk(fm,a=='fn'?1:-1);return render()}
if(a=='ep'||a=='en'){eo+=a=='en'?1:-1;return render()}
if(a=='hp'){hm='p';off=0;return render()}
if(a=='edl'){S.el.items=S.el.items.filter(x=>x.id!=b.closest('.row').dataset.t);save();return render()}
if(a=='ead'){S.el.items.push({id:uid(),t:''});save();render();const r=document.querySelectorAll('.crm .row input');r[r.length-1].focus();return}
if(a=='go'){v=s.t.find(x=>x.id==b.closest('.row').dataset.t).p;ed=false;render();$('#main').scrollTop=0;return}
if(a=='rep'){const t=s.t.find(x=>x.id==b.closest('.row').dataset.t),n=prompt('Repeat: weekdays like "Su Th", or a number = every N days. Empty = every day.',t.r?(t.r.w?t.r.w.map(i=>DW[i]).join(' '):t.r.e):'');
if(n===null)return;const w=n.match(/su|mo|tu|we|th|fr|sa/gi);
t.r=/^\s*\d+\s*$/.test(n)?{e:Math.max(1,+n)}:w?{w:[...new Set(w.map(x=>DW.findIndex(y=>y.toLowerCase()==x.toLowerCase())))]}:null;save();return render()}
if(a=='edit'){ed=!ed;return render()}
if(a=='reset'){if(confirm("Clear all of today's checkmarks?")){delete S.d[tk()];save();render()}return}
if(a=='prev'||a=='next'){off+=a=='next'?1:-1;return render()}
if(a=='hw'||a=='hm'){hm=a=='hw'?'w':'m';off=0;return render()}
if(a=='addsec'){S.s.push({id:uid(),n:'New section',t:[]});save();return render()}
if(a=='delsec'){if(confirm('Delete this section?')){S.s=S.s.filter(x=>x!=s);save();render()}return}
if(a=='del'){s.t=s.t.filter(t=>t.id!=b.closest('.row').dataset.t);save();return render()}
if(a=='add'){s.t.push({id:uid(),n:''});save();render();const r=document.querySelectorAll(`[data-s="${s.id}"] .row input`);r[r.length-1].focus();return}
if(a=='tp'||a=='tm'){const st=S.set[k],e2=ent(tk()),o=(e2.v=e2.v||{})[k]||0;let n=o+(a=='tp'?st:-st);n=Math.max(0,k=='j'?Math.min(10,n):n);e2.v[k]=n;save();render();
if('wp'.includes(k)&&S.g[k]&&o<S.g[k]&&n>=S.g[k])toast('Goal hit! +25 XP');return}
if(a=='rel'){const n=prompt('Log a relapse. What happened? (optional note)');if(n===null)return;const c=days();
S.st.best=Math.max(S.st.best,c);S.st.log.push({d:tk(),n:n.trim(),s:c});S.st.start=tk();save();render();toast('Logged. Streak restarted.');return}
if(a=='note'){const r=S.st.log[b.dataset.i],n=prompt('Note',r.n);if(n!==null){r.n=n;save();render()}return}
if(a=='nn'){const n={id:uid(),t:'',b:'',d:tk(),c:Date.now(),tr:false,u:Date.now()};S.n.push(n);nid=n.id;save();render();$('#nt').focus();return}
if(a=='nb'){nid=null;return render()}
if(a=='tn'){nt.tr=!nt.tr;save();return render()}
if(a=='nd'){if(confirm('Delete this note?')){S.n=S.n.filter(x=>x!=nt);nid=null;save();render()}}});
document.addEventListener('input',e=>{const i=e.target;if(i.dataset.sk){if(+i.value>0)S.set[i.dataset.sk]=+i.value;save();return}
if(i.dataset.gk){S.g[i.dataset.gk]=Math.max(0,+i.value||0);save();return}
if(i.dataset.f){const F=S.fin[fm]||(S.fin[fm]={i:[],o:[]}),c=F[i.dataset.f],r=c[i.dataset.i]||(c[i.dataset.i]={n:'',a:''});r[i.dataset.p]=i.value;save();$('#fs').innerHTML=fsum();return}
if(i.dataset.ei){S.el.items.find(x=>x.id==i.dataset.ei).t=i.value;save();return}
if(i.dataset.en){eday().n[i.dataset.en]=i.value;save();return}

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
if(tg){if(drag.closest('.crm')){const L=S.el.items,[m]=L.splice(L.findIndex(x=>x.id==drag.dataset.t),1);L.splice(L.findIndex(x=>x.id==tg.dataset.t)+(bf?0:1),0,m)}else if(kd=='section'){const[m]=S.s.splice(S.s.findIndex(x=>x.id==drag.dataset.s),1),j=S.s.findIndex(x=>x.id==tg.dataset.s);S.s.splice(j+(bf?0:1),0,m)}
else{const id=drag.dataset.t;let t;S.s.forEach(s=>{const i=s.t.findIndex(x=>x.id==id);if(i>=0)t=s.t.splice(i,1)[0]});
const s2=S.s.find(s=>s.id==tg.closest('section').dataset.s);s2.t.splice(s2.t.findIndex(x=>x.id==tg.dataset.t)+(bf?0:1),0,t)}save()}
drag=tg=null;render()}
document.addEventListener('pointerup',end);
document.addEventListener('pointercancel',()=>{tg=null;end()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!ed&&!drag&&!['notes','fin','crm','set'].includes(v))render()});
setInterval(()=>{if(v=='trk'&&!document.hidden)render()},60000);
render();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js'));
