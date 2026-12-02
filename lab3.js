/* lab3.js — Mexanika, 1-to‘plam. lab.html oxirida (lab2.js dan keyin) yuklanadi. */
const pk=a=>a[Math.floor(Math.random()*a.length)];

EXPS.push(
{id:'tekis',cat:'MEXANIKA',ic:'🚙',title:'Tekis harakat',desc:'Yo‘l, tezlik va vaqt: s = υt',dur:3,
 sl:[{k:'v',n:'Tezlik υ',u:'m/s',min:1,max:30,st:1,v:10},{k:'t',n:'Vaqt t',u:'s',min:1,max:10,st:1,v:5}],
 task(){const S=pk([60,90,120,150,200]);return{t:`Mashina aniq ${S} m yo‘l bossin (±1 m). υ va t ni tanlang.`,ok:s=>Math.abs(s.v*s.t-S)<=1}},
 calc(s){const S=s.v*s.t;return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Tekis harakatda yo‘l<br><i>s = υ · t</i><br>s = ${f1(s.v)} · ${f1(s.t)} = <b>${f1(S)} m</b>`,
  res:[['Yo‘l s',f1(S)+' m'],['Tezlik',f1(s.v*3.6)+' km/soat'],['Vaqt',f1(s.t)+' s'],['υ = s / t',f1(s.v)+' m/s']]}},
 draw(c,s,p){const sc=(W-90)/300,t=p*s.t;
  c.fillStyle='#1b2142';c.fillRect(0,110,W,60);c.strokeStyle='#8b5cf6';c.setLineDash([20,14]);c.beginPath();c.moveTo(0,140);c.lineTo(W,140);c.stroke();c.setLineDash([]);
  c.fillStyle='#94a3b8';c.font='13px sans-serif';for(let m=0;m<=300;m+=50)c.fillText(m+' m',30+m*sc-10,195);
  c.font='34px sans-serif';c.fillText('🚙',20+s.v*t*sc,146);
  c.strokeStyle='rgba(56,189,248,.35)';c.strokeRect(10,215,W-20,190);c.fillStyle='#94a3b8';c.font='13px sans-serif';c.fillText('x(t), m',18,233);
  c.strokeStyle='#38bdf8';c.lineWidth=3;c.beginPath();c.moveTo(20,395);c.lineTo(20+(W-40)*t/10,395-170*(s.v*t)/300);c.stroke();c.lineWidth=1;
  c.fillStyle='#fbbf24';c.font='14px sans-serif';c.fillText('t = '+f1(t)+' s   s = '+f1(s.v*t)+' m',W-200,24)}},

{id:'uchr',cat:'MEXANIKA',ic:'🚘',title:'Ikki jismning uchrashuvi',desc:'Bir-biriga qarab harakat',dur:3,
 sl:[{k:'v1',n:'Birinchi mashina υ₁',u:'m/s',min:5,max:30,st:1,v:15},{k:'v2',n:'Ikkinchi mashina υ₂',u:'m/s',min:5,max:30,st:1,v:10}],
 task(){const T=pk([10,12,15,20]);return{t:`Mashinalar orasi 300 m. Ular aniq ${T} s dan keyin uchrashsin (±0,2 s). υ₁ va υ₂ ni tanlang.`,ok:s=>Math.abs(300/(s.v1+s.v2)-T)<=.2}},
 calc(s){const T=300/(s.v1+s.v2),x=s.v1*T;return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Bir-biriga qarab harakat: tezliklar qo‘shiladi<br><i>t = S / (υ₁ + υ₂)</i><br>t = 300 / (${f1(s.v1)} + ${f1(s.v2)}) = <b>${f1(T)} s</b><br>Uchrashuv joyi <i>x = υ₁t</i> = <b>${f1(x)} m</b>`,
  res:[['Uchrashuv vaqti',f1(T)+' s'],['Joyi (1-mashinadan)',f1(x)+' m'],['υ₁ + υ₂',f1(s.v1+s.v2)+' m/s'],['Oraliq','300 m']]}},
 draw(c,s,p){const Tm=300/(s.v1+s.v2),t=p*Tm,sc=(W-100)/300,x1=s.v1*t,x2=300-s.v2*t;
  c.fillStyle='#1b2142';c.fillRect(0,170,W,60);c.strokeStyle='#8b5cf6';c.setLineDash([20,14]);c.beginPath();c.moveTo(0,200);c.lineTo(W,200);c.stroke();c.setLineDash([]);
  c.fillStyle='#94a3b8';c.font='13px sans-serif';for(let m=0;m<=300;m+=50)c.fillText(m+' m',40+m*sc-10,255);
  c.font='34px sans-serif';c.fillText('🚗',30+x1*sc,206);c.fillText('🚕',30+x2*sc,206);
  if(p>=1){c.fillText('💥',30+x1*sc+18,150)}
  c.fillStyle='#fbbf24';c.font='14px sans-serif';c.fillText('t = '+f1(t)+' s',W-100,24);
  c.fillStyle='#38bdf8';c.fillText('υ₁ = '+f1(s.v1)+' m/s',20,300);c.fillStyle='#fb7185';c.fillText('υ₂ = '+f1(s.v2)+' m/s',W-150,300)}},

{id:'ishq',cat:'MEXANIKA',ic:'🧱',title:'Ishqalanish kuchi',desc:'Sirpanish ishqalanishi: F = μmg',dur:3,
 sl:[{k:'m',n:'Massa m',u:'kg',min:1,max:20,st:1,v:5},{k:'mu',n:'Ishqalanish koeffitsienti μ',u:'',min:.05,max:.8,st:.05,v:.3}],
 task(){const m=pk([2,5,10,20]),mu=pk([.2,.3,.4,.5]),X=Math.round(m*mu*G);return{t:`Ishqalanish kuchi aniq ${X} N bo‘lsin (±1 N). m va μ ni tanlang.`,ok:s=>Math.abs(s.m*s.mu*G-X)<=1}},
 calc(s){const F=s.mu*s.m*G,a=s.mu*G,d=36/(2*a);return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Sirpanish ishqalanish kuchi<br><i>F = μ · N = μ · m · g</i><br>F = ${f1(s.mu)} · ${f1(s.m)} · 9,8 = <b>${f1(F)} N</b><br>Sekinlanish <i>a = μg</i> = <b>${f1(a)} m/s²</b>`,
  res:[['Ishqalanish F',f1(F)+' N'],['Og‘irlik mg',f1(s.m*G)+' N'],['Sekinlanish a',f1(a)+' m/s²'],['6 m/s dan to‘xtash',f1(d)+' m']]}},
 draw(c,s,p){const F=s.mu*s.m*G,sd=36/(2*s.mu*G),sc=(W-200)/40,gy=300,x=40+sd*(1-(1-p)*(1-p))*sc,w=70,h=50;
  c.fillStyle='#1b2142';c.fillRect(0,gy,W,8);c.fillStyle='#94a3b8';c.font='12px sans-serif';for(let m=0;m<=40;m+=10)c.fillText(m+' m',40+m*sc-10,gy+26);
  c.fillStyle='#38bdf8';c.fillRect(x,gy-h,w,h);c.fillStyle='#fff';c.font='bold 14px sans-serif';c.fillText(s.m+' kg',x+12,gy-h/2+5);
  const arr=(x0,y0,x1,y1,col,lab)=>{c.strokeStyle=col;c.fillStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.lineWidth=1;c.font='13px sans-serif';c.fillText(lab,x1+(x1>=x0?6:-62),y1+(y1>y0?14:-6))};
  arr(x+w/2,gy-h/2,x+w/2,gy-h/2+Math.min(80,s.m*4+20),'#f59e0b','mg');
  arr(x+w/2,gy-h/2,x+w/2,gy-h/2-Math.min(80,s.m*4+20),'#10b981','N');
  arr(x,gy-8,x-Math.min(150,F*1.2+10),gy-8,'#ec4899','F ishq = '+f1(F)+' N');
  c.fillStyle='#fbbf24';c.font='14px sans-serif';c.fillText('Boshlang‘ich tezlik 6 m/s',W-210,24)}},

{id:'guk',cat:'MEXANIKA',ic:'🪀',title:'Guk qonuni: prujina',desc:'Elastiklik kuchi: Δx = mg / k',dur:2.5,
 sl:[{k:'k',n:'Bikrlik k',u:'N/m',min:50,max:500,st:10,v:200},{k:'m',n:'Yuk massasi m',u:'kg',min:.5,max:5,st:.5,v:1}],
 task(){const k=pk([100,200,400]),m=pk([1,2,3,4]),X=Math.round(m*G/k*1000)/10;return{t:`Prujina aniq ${f1(X)} sm ga cho‘zilsin (±0,5 sm). k va m ni tanlang.`,ok:s=>Math.abs(s.m*G/s.k*100-X)<=.5}},
 calc(s){const x=s.m*G/s.k;return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Guk qonuni: <i>F = k · Δx</i><br>Muvozanatda <i>kΔx = mg</i> ⇒ <i>Δx = mg / k</i><br>Δx = ${f1(s.m)} · 9,8 / ${f1(s.k)} = <b>${f1(x*100)} sm</b>`,
  res:[['Cho‘zilish Δx',f1(x*100)+' sm'],['Elastiklik kuchi',f1(s.k*x)+' N'],['Yuk og‘irligi',f1(s.m*G)+' N'],['Energiya kΔx²/2',f1(s.k*x*x/2)+' J']]}},
 draw(c,s,p){const xc=s.m*G/s.k*100,k=p===0?1:(1-Math.exp(-4*p)*Math.cos(12*p)),e=xc*2.2*k,top=30,y0=top+80,y1=y0+e,cx=W/2;
  c.fillStyle='#475569';c.fillRect(cx-90,top-14,180,14);
  c.strokeStyle='#38bdf8';c.lineWidth=3;c.beginPath();c.moveTo(cx,top);
  const n=12;for(let i=1;i<=n;i++){const yy=top+(y1-top)*i/(n+1);c.lineTo(cx+(i%2?18:-18),yy)}c.lineTo(cx,y1);c.stroke();c.lineWidth=1;
  c.fillStyle='#a855f7';c.fillRect(cx-32,y1,64,50);c.fillStyle='#fff';c.font='bold 14px sans-serif';c.fillText(f1(s.m)+' kg',cx-24,y1+30);
  c.strokeStyle='rgba(148,163,184,.6)';c.fillStyle='#94a3b8';c.font='12px sans-serif';
  for(let cm=0;cm<=100;cm+=10){const yy=y0+cm*2.2;c.beginPath();c.moveTo(cx+90,yy);c.lineTo(cx+110,yy);c.stroke();c.fillText(cm+' sm',cx+116,yy+4)}
  c.fillStyle='#fbbf24';c.font='14px sans-serif';c.fillText('Δx = '+f1(e/2.2)+' sm',20,26)}}
);

/* O‘quv tartibi: tekis harakatdan boshlab ketma-ket */
const SEQ=['tekis','tez','uchr','tush','otil','nyu','ishq','guk','may','om','sin'];
EXPS.sort((a,b)=>{const i=SEQ.indexOf(a.id),j=SEQ.indexOf(b.id);return(i<0?99:i)-(j<0?99:j)});
renderList();
