/* lab2.js — lab.html ga qo‘shimcha tajribalar. lab.html oxirida yuklanadi. */
const rng=s=>s.v*s.v*Math.sin(2*s.al*Math.PI/180)/G;
const per=L=>2*Math.PI*Math.sqrt(L/G);
const be=s=>Math.asin(Math.sin(s.al*Math.PI/180)/s.n)*180/Math.PI;
const pick=a=>a[Math.floor(Math.random()*a.length)];

EXPS.push(
{id:'otil',cat:'MEXANIKA',ic:'🎯',title:'Burchak ostida otilgan jism',desc:'Uchish uzoqligi va traektoriya',dur:3,
 sl:[{k:'v',n:'Boshlang‘ich tezlik υ₀',u:'m/s',min:5,max:30,st:1,v:20},{k:'al',n:'Otish burchagi α',u:'°',min:15,max:75,st:1,v:45}],
 task(){const R=pick([20,30,40,50,60]);return{t:`Jism aniq ${R} m uzoqqa borib tushsin (±2 m). υ₀ va α ni tanlang.`,ok:s=>Math.abs(rng(s)-R)<=2}},
 calc(s){const r=s.al*Math.PI/180,R=rng(s),T=2*s.v*Math.sin(r)/G,Hm=Math.pow(s.v*Math.sin(r),2)/(2*G);return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Uchish uzoqligi<br><i>L = υ₀² · sin2α / g</i><br>L = ${f1(s.v)}² · sin${f1(2*s.al)}° / 9,8 = <b>${f1(R)} m</b><br>Uchish vaqti <i>t = 2υ₀sinα / g</i> = <b>${f1(T)} s</b>`,
  res:[['Uzoqlik L',f1(R)+' m'],['Maks. balandlik',f1(Hm)+' m'],['Uchish vaqti',f1(T)+' s'],['Eng uzoq (45°)',f1(s.v*s.v/G)+' m']]}},
 draw(c,s,p){const a=s.al*Math.PI/180,vx=s.v*Math.cos(a),vy=s.v*Math.sin(a),T=2*vy/G,t=p*T,sc=(W-80)/100,gy=H-50;
  c.fillStyle='#14532d';c.fillRect(0,gy+10,W,H-gy);c.fillStyle='#94a3b8';c.font='13px sans-serif';
  for(let m=0;m<=100;m+=20)c.fillText(m+' m',40+m*sc-12,gy+30);
  c.strokeStyle='rgba(56,189,248,.45)';c.setLineDash([6,6]);c.beginPath();
  for(let i=0;i<=40;i++){const tt=T*i/40,x=40+vx*tt*sc,y=gy-(vy*tt-G*tt*tt/2)*sc;i?c.lineTo(x,y):c.moveTo(x,y)}
  c.stroke();c.setLineDash([]);
  c.font='28px sans-serif';c.fillText('⚽',40+vx*t*sc-14,gy-(vy*t-G*t*t/2)*sc+8);
  c.fillStyle='#fbbf24';c.font='14px sans-serif';c.fillText('t = '+f1(t)+' s',W-100,24)}},

{id:'may',cat:'MEXANIKA',ic:'⏱️',title:'Matematik mayatnik',desc:'Ip uzunligi va tebranish davri',dur:5,
 sl:[{k:'L',n:'Ip uzunligi l',u:'m',min:.2,max:3,st:.05,v:1}],
 task(){const T=pick([1,1.5,2,2.5]);return{t:`Mayatnikning tebranish davri aniq ${f1(T)} s bo‘lsin (±0,05 s). Uzunlikni tanlang.`,ok:s=>Math.abs(per(s.L)-T)<=.05}},
 calc(s){const T=per(s.L);return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Matematik mayatnik davri<br><i>T = 2π √(l / g)</i><br>T = 2π √(${f1(s.L)} / 9,8) = <b>${f1(T)} s</b><br>Chastota <i>ν = 1 / T</i> = <b>${f1(1/T)} Hz</b>`,
  res:[['Davr T',f1(T)+' s'],['Chastota ν',f1(1/T)+' Hz'],['Uzunlik l',f1(s.L)+' m'],['g','9,8 m/s²']]}},
 draw(c,s,p){const T=per(s.L),t=p*5,th=.35*Math.cos(2*Math.PI*t/T),px=W/2,py=40,l=50+s.L*95,bx=px+l*Math.sin(th),by=py+l*Math.cos(th);
  c.strokeStyle='#64748b';c.lineWidth=5;c.beginPath();c.moveTo(px-80,py);c.lineTo(px+80,py);c.stroke();
  c.strokeStyle='rgba(148,163,184,.9)';c.lineWidth=2;c.beginPath();c.moveTo(px,py);c.lineTo(bx,by);c.stroke();
  c.fillStyle='#a855f7';c.beginPath();c.arc(bx,by,18,0,7);c.fill();c.lineWidth=1;
  c.fillStyle='#fbbf24';c.font='15px sans-serif';c.fillText('t = '+f1(t)+' s',W-110,26);c.fillText('Tebranishlar: '+Math.floor(t/T),20,26)}},

{id:'nyu',cat:'MEXANIKA',ic:'🛒',title:'Nyutonning 2-qonuni',desc:'Kuch, massa va tezlanish',dur:3,
 sl:[{k:'m',n:'Massa m',u:'kg',min:1,max:10,st:1,v:2},{k:'F',n:'Kuch F',u:'N',min:1,max:50,st:1,v:8}],
 task(){const a=pick([1,2,2.5,4,5]);return{t:`Aravacha aniq ${f1(a)} m/s² tezlanish olsin (±0,05). m va F ni tanlang.`,ok:s=>Math.abs(s.F/s.m-a)<=.05}},
 calc(s){const a=s.F/s.m;return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Nyutonning ikkinchi qonuni<br><i>a = F / m</i><br>a = ${f1(s.F)} / ${f1(s.m)} = <b>${f1(a)} m/s²</b><br>3 s da yo‘l <i>s = at²/2</i> = <b>${f1(a*4.5)} m</b>`,
  res:[['Tezlanish a',f1(a)+' m/s²'],['3 s dagi tezlik',f1(a*3)+' m/s'],['3 s dagi yo‘l',f1(a*4.5)+' m'],['Kuch F',f1(s.F)+' N']]}},
 draw(c,s,p){const a=s.F/s.m,gy=300,w=60+s.m*6,x=40+(W-w-200)*p*p,al=Math.min(110,s.F*2.5);
  c.fillStyle='#1b2142';c.fillRect(0,gy,W,6);c.fillStyle='#38bdf8';c.fillRect(x,gy-w*.7,w,w*.7);
  c.fillStyle='#fff';c.font='bold 15px sans-serif';c.fillText(s.m+' kg',x+8,gy-w*.3);
  c.fillStyle='#222';[x+12,x+w-12].forEach(z=>{c.beginPath();c.arc(z,gy-3,7,0,7);c.fill()});
  c.strokeStyle='#ec4899';c.lineWidth=5;c.beginPath();c.moveTo(x+w,gy-w*.35);c.lineTo(x+w+al,gy-w*.35);c.stroke();c.lineWidth=1;
  c.fillStyle='#ec4899';c.font='14px sans-serif';c.fillText('F = '+s.F+' N',x+w+8,gy-w*.35-12);
  c.fillStyle='#fbbf24';c.fillText('a = '+f1(a)+' m/s²   t = '+f1(p*3)+' s',W-250,26)}},

{id:'sin',cat:'OPTIKA',ic:'🔦',title:'Yorug‘lik sinishi',desc:'Snellius qonuni: sinα / sinβ = n',dur:2,
 sl:[{k:'al',n:'Tushish burchagi α',u:'°',min:10,max:80,st:1,v:45},{k:'n',n:'Sindirish ko‘rsatkichi n',u:'',min:1,max:2,st:.05,v:1.5}],
 task(){const b=pick([20,25,30]);return{t:`Sinish burchagi aniq ${b}° bo‘lsin (±1°). α va n ni tanlang.`,ok:s=>Math.abs(be(s)-b)<=1}},
 calc(s){const sa=Math.sin(s.al*Math.PI/180),b=be(s);return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Yorug‘likning sinish qonuni<br><i>sinα / sinβ = n</i> ⇒ <i>sinβ = sinα / n</i><br>sinβ = ${f1(sa)} / ${f1(s.n)} = <b>${f1(sa/s.n)}</b><br>β = <b>${f1(b)}°</b>`,
  res:[['Sinish burchagi β',f1(b)+'°'],['sinα',f1(sa)],['sinβ',f1(sa/s.n)],['Tezlik c/n',f1(300000/s.n)+' km/s']]}},
 draw(c,s,p){const a=s.al*Math.PI/180,b=Math.asin(Math.sin(a)/s.n),cx=W/2,cy=H/2,L=200,pi=p===0?1:Math.min(1,p*2),pr=p===0?1:Math.max(0,p*2-1);
  c.fillStyle='rgba(56,189,248,.14)';c.fillRect(0,cy,W,H-cy);c.fillStyle='#94a3b8';c.font='13px sans-serif';
  c.fillText('havo  n = 1',12,cy-10);c.fillText('shisha  n = '+f1(s.n),12,cy+22);
  c.strokeStyle='rgba(148,163,184,.6)';c.setLineDash([6,6]);c.beginPath();c.moveTo(cx,cy-L-10);c.lineTo(cx,cy+L+10);c.stroke();c.setLineDash([]);
  c.lineWidth=4;c.strokeStyle='#fff';c.beginPath();c.moveTo(cx-Math.sin(a)*L*pi,cy-Math.cos(a)*L*pi);c.lineTo(cx,cy);c.stroke();
  c.strokeStyle='#fbbf24';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.sin(b)*L*pr,cy+Math.cos(b)*L*pr);c.stroke();c.lineWidth=1;
  c.fillStyle='#fff';c.font='15px sans-serif';c.fillText('α = '+f1(s.al)+'°',cx-110,cy-60);
  c.fillStyle='#fbbf24';c.fillText('β = '+f1(b*180/Math.PI)+'°',cx+40,cy+80)}}
);

/* Bo‘limlar bo‘yicha tartiblash va ro‘yxatni yangilash */
const ORD=['MEXANIKA','ELEKTR','OPTIKA'];
EXPS.sort((a,b)=>ORD.indexOf(a.cat)-ORD.indexOf(b.cat));
renderList();

