/* lab4.js — Mexanika, 2-to‘plam. lab.html oxirida (lab3.js dan keyin) yuklanadi. */
EXPS.push(
{id:'ayl',cat:'MEXANIKA',ic:'🎡',title:'Aylanma harakat',desc:'Markazga intilma tezlanish a = υ²/R',dur:3,
 sl:[{k:'R',n:'Radius R',u:'m',min:.5,max:5,st:.5,v:2},{k:'v',n:'Chiziqli tezlik υ',u:'m/s',min:1,max:15,st:1,v:6}],
 task(){const R=pk([1,2,4]),v=pk([4,6,8]),X=Math.round(v*v/R*10)/10;return{t:`Markazga intilma tezlanish aniq ${f1(X)} m/s² bo‘lsin (±0,5). R va υ ni tanlang.`,ok:s=>Math.abs(s.v*s.v/s.R-X)<=.5}},
 calc(s){const a=s.v*s.v/s.R,T=2*Math.PI*s.R/s.v;return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Markazga intilma tezlanish<br><i>a = υ² / R</i><br>a = ${f1(s.v)}² / ${f1(s.R)} = <b>${f1(a)} m/s²</b><br>Aylanish davri <i>T = 2πR / υ</i> = <b>${f1(T)} s</b>`,
  res:[['Tezlanish a',f1(a)+' m/s²'],['Davr T',f1(T)+' s'],['Burchak tezlik ω',f1(s.v/s.R)+' rad/s'],['Chastota ν',f1(1/T)+' Hz']]}},
 draw(c,s,p){const cx=W/2,cy=H/2,r=30+s.R*30,om=Math.min(s.v/s.R,6),th=p===0?0:p*3*om,bx=cx+r*Math.cos(th),by=cy+r*Math.sin(th),a=s.v*s.v/s.R;
  c.strokeStyle='rgba(139,92,246,.5)';c.setLineDash([6,6]);c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();c.setLineDash([]);
  c.strokeStyle='rgba(148,163,184,.7)';c.beginPath();c.moveTo(cx,cy);c.lineTo(bx,by);c.stroke();
  c.fillStyle='#94a3b8';c.beginPath();c.arc(cx,cy,5,0,7);c.fill();
  c.fillStyle='#38bdf8';c.beginPath();c.arc(bx,by,14,0,7);c.fill();
  const al=Math.min(90,a*6+15),ux=(cx-bx)/r,uy=(cy-by)/r;
  c.strokeStyle='#ec4899';c.lineWidth=4;c.beginPath();c.moveTo(bx,by);c.lineTo(bx+ux*al,by+uy*al);c.stroke();c.lineWidth=1;
  c.fillStyle='#ec4899';c.font='14px sans-serif';c.fillText('a = '+f1(a)+' m/s²',20,26);
  c.fillStyle='#fbbf24';c.fillText('R = '+f1(s.R)+' m   υ = '+f1(s.v)+' m/s',20,48)}},

{id:'og',cat:'MEXANIKA',ic:'⚖️',title:'Og‘irlik va massa',desc:'Og‘irlik kuchi: P = mg',dur:2,
 sl:[{k:'m',n:'Massa m',u:'kg',min:1,max:50,st:1,v:10},{k:'g',n:'Erkin tushish tezlanishi g',u:'m/s²',min:1.6,max:25,st:.1,v:9.8}],
 task(){const m=pk([2,5,10,20]),g=pk([1.6,3.7,9.8]),P=Math.round(m*g);return{t:`Jismning og‘irligi aniq ${P} N bo‘lsin (±2 N). m va g ni tanlang (Oy: g = 1,6; Mars: 3,7; Yer: 9,8).`,ok:s=>Math.abs(s.m*s.g-P)<=2}},
 calc(s){const P=s.m*s.g,pl=s.g<2.5?'Oy':s.g<6?'Mars':s.g<15?'Yer':'Yupiter';return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Og‘irlik kuchi<br><i>P = m · g</i><br>P = ${f1(s.m)} · ${f1(s.g)} = <b>${f1(P)} N</b><br>Massa hamma joyda bir xil, og‘irlik esa sayyoraga bog‘liq.`,
  res:[['Og‘irlik P',f1(P)+' N'],['Massa m',f1(s.m)+' kg'],['g ga yaqin sayyora',pl],['Yerdagi og‘irlik',f1(s.m*G)+' N']]}},
 draw(c,s,p){const P=s.m*s.g*(p===0?1:p),sz=36+Math.sqrt(s.m)*10,gy=330,x=W/2-sz/2;
  c.fillStyle='#1b2142';c.fillRect(0,gy,W,H-gy);
  c.fillStyle='#a855f7';c.fillRect(x,gy-sz,sz,sz);c.fillStyle='#fff';c.font='bold 14px sans-serif';c.fillText(f1(s.m)+' kg',x+6,gy-sz/2+5);
  const al=Math.min(150,P/8+10);c.strokeStyle='#f59e0b';c.lineWidth=5;c.beginPath();c.moveTo(W/2,gy-sz/2);c.lineTo(W/2,gy-sz/2+al);c.stroke();c.lineWidth=1;
  c.fillStyle='#f59e0b';c.font='14px sans-serif';c.fillText('P = '+f1(P)+' N',W/2+12,gy-sz/2+al);
  c.strokeStyle='rgba(56,189,248,.4)';c.strokeRect(40,50,W-80,26);c.fillStyle='#38bdf8';c.fillRect(42,52,(W-84)*Math.min(1,P/1250),22);
  c.fillStyle='#94a3b8';c.font='12px sans-serif';c.fillText('Dinamometr: 0',40,100);c.fillText('1250 N',W-90,100)}},

{id:'qiya',cat:'MEXANIKA',ic:'⛰️',title:'Qiya tekislik',desc:'Tezlanish a = g(sinα − μcosα)',dur:3,
 sl:[{k:'al',n:'Qiyalik burchagi α',u:'°',min:5,max:60,st:1,v:30},{k:'mu',n:'Ishqalanish koeffitsienti μ',u:'',min:0,max:.6,st:.05,v:0}],
 task(){const al=pk([20,30,40,50]),mu=pk([0,.1,.2]),r=al*Math.PI/180,X=Math.round(G*(Math.sin(r)-mu*Math.cos(r))*10)/10;return{t:`Jism aniq ${f1(X)} m/s² tezlanish bilan sirpansin (±0,3). α va μ ni tanlang.`,ok:s=>Math.abs(qa(s)-X)<=.3}},
 calc(s){const r=s.al*Math.PI/180,a=qa(s);return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Qiya tekislikdagi jism (Nyuton 2-qonuni)<br><i>a = g (sinα − μ cosα)</i><br>a = 9,8 · (${f1(Math.sin(r))} − ${f1(s.mu)} · ${f1(Math.cos(r))}) = <b>${f1(a)} m/s²</b>${a<=0?'<br>Ishqalanish kuchli: jism sirpanmaydi.':''}`,
  res:[['Tezlanish a',f1(a)+' m/s²'],['3 s dagi yo‘l',f1(a*4.5)+' m'],['3 s dagi tezlik',f1(a*3)+' m/s'],['sinα / cosα',f1(Math.sin(r))+' / '+f1(Math.cos(r))]]}},
 draw(c,s,p){const r=s.al*Math.PI/180,a=qa(s),L=420,x0=60,y0=380-L*Math.sin(r),t=p*3,u=Math.min(L-50,.5*a*t*t*20);
  c.fillStyle='rgba(56,189,248,.14)';c.strokeStyle='#38bdf8';c.lineWidth=3;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+L*Math.cos(r),380);c.lineTo(x0,380);c.closePath();c.fill();c.stroke();c.lineWidth=1;
  c.save();c.translate(x0+u*Math.cos(r),y0+u*Math.sin(r));c.rotate(r);c.fillStyle='#a855f7';c.fillRect(8,-40,44,40);c.restore();
  c.fillStyle='#fbbf24';c.font='14px sans-serif';c.fillText('α = '+f1(s.al)+'°',x0+L*Math.cos(r)-80,372);
  c.fillText('a = '+f1(a)+' m/s²   t = '+f1(t)+' s',W-250,26)}},

{id:'bos',cat:'MEXANIKA',ic:'👢',title:'Qattiq jismlarning bosimi',desc:'Bosim: p = F / S',dur:2,
 sl:[{k:'F',n:'Bosim kuchi F',u:'N',min:10,max:500,st:10,v:200},{k:'S',n:'Yuza S',u:'sm²',min:5,max:200,st:5,v:100}],
 task(){const F=pk([100,200,400]),S=pk([50,100,200]),X=Math.round(F*10/S*10)/10;return{t:`Qumga bosim aniq ${f1(X)} kPa bo‘lsin (±2 kPa). F va S ni tanlang.`,ok:s=>Math.abs(s.F*10/s.S-X)<=2}},
 calc(s){const pk_=s.F*10/s.S;return{
  law:`<div class="t">📐 Bajarilayotgan qonun</div>Bosim<br><i>p = F / S</i><br>p = ${f1(s.F)} N / ${f1(s.S/10000)} m² = <b>${f1(pk_*1000)} Pa</b> = <b>${f1(pk_)} kPa</b><br>Yuza kichik bo‘lsa, bosim katta bo‘ladi (igna, pichoq).`,
  res:[['Bosim p',f1(pk_)+' kPa'],['Kuch F',f1(s.F)+' N'],['Yuza S',f1(s.S)+' sm²'],['Atmosferaga nisbatan',f1(pk_/101.3)+' marta']]}},
 draw(c,s,p){const pr=s.F*10/s.S,w=30+s.S*1.8,dep=Math.min(70,8*Math.log2(1+pr/5))*(p===0?1:p),gy=300,x=W/2-w/2;
  c.fillStyle='#a16207';c.fillRect(0,gy,W,H-gy);c.fillStyle='#78350f';c.fillRect(x,gy,w,dep);
  c.fillStyle='#38bdf8';c.fillRect(x,gy-60+dep,w,60);c.fillStyle='#fff';c.font='bold 14px sans-serif';c.fillText('S = '+f1(s.S)+' sm²',x+6,gy-26+dep);
  const al=Math.min(120,s.F/4+20);c.strokeStyle='#ec4899';c.lineWidth=5;c.beginPath();c.moveTo(W/2,gy-60+dep-al);c.lineTo(W/2,gy-60+dep);c.stroke();c.lineWidth=1;
  c.fillStyle='#ec4899';c.font='14px sans-serif';c.fillText('F = '+f1(s.F)+' N',W/2+12,gy-60+dep-al+14);
  c.fillStyle='#fbbf24';c.fillText('p = '+f1(pr)+' kPa',20,26)}}
);
const qa=s=>{const r=s.al*Math.PI/180;return Math.max(0,G*(Math.sin(r)-s.mu*Math.cos(r)))};

const SEQ2=['tekis','tez','uchr','tush','otil','ayl','nyu','og','ishq','guk','qiya','bos','may','om','sin'];
EXPS.sort((a,b)=>{const i=SEQ2.indexOf(a.id),j=SEQ2.indexOf(b.id);return(i<0?99:i)-(j<0?99:j)});
renderList();
