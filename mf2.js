/* mf2.js — Molekulyar fizika, 2-to‘plam (60–62-mavzular). molekulyar.html oxirida yuklanadi. */
SIMS.tezlik={sl:[{k:'T',n:'Temperatura T',u:'K',min:100,max:900,st:10,v:300}],
 init(){this.m=[];for(let i=0;i<70;i++){const a=Math.random()*6.28,s=.5+Math.random()*1.5;this.m.push({x:Math.random()*W,y:Math.random()*H,vx:Math.cos(a)*s*2,vy:Math.sin(a)*s*2})}},
 draw(c,v){const k=Math.sqrt(v.T/300);
  this.m.forEach(m=>{m.x+=m.vx*k;m.y+=m.vy*k;if(m.x<0||m.x>W)m.vx*=-1;if(m.y<0||m.y>H)m.vy*=-1;
   const sp=Math.hypot(m.vx,m.vy)*k;c.fillStyle='hsl('+Math.max(0,210-sp*60)+',90%,60%)';c.beginPath();c.arc(m.x,m.y,6,0,7);c.fill()});
  c.fillStyle='#fbbf24';c.font='bold 16px sans-serif';c.fillText('T = '+v.T+' K',16,28);
  c.fillText('υ(havo) ≈ '+Math.round(Math.sqrt(3*8.31*v.T/.029))+' m/s',16,52)}};

TOPICS.push(
{n:60,emoji:'🌡️',sim:'tezlik',
 imp:'Termometrlar, sovutgichlar va kosmik tadqiqotlarda temperatura Kelvin shkalasida o‘lchanadi. Ilm-fanda hisoblar aynan absolyut temperatura bilan bajariladi.',
 txt:['Temperatura molekulalar harakatining o‘rtacha kinetik energiyasini ifodalaydi: jism qanchalik issiq bo‘lsa, molekulalari shunchalik tez harakatlanadi.','Absolyut temperatura Kelvin shkalasida o‘lchanadi. Absolyut nol (0 K) Selsiy shkalasida taxminan −273 °C ga to‘g‘ri keladi. Bir kelvinlik oraliq bir gradus Selsiyga teng.','Gaz molekulalarining o‘rtacha kinetik energiyasi absolyut temperaturaga to‘g‘ri proporsional.'],
 f:[['Kelvin va Selsiy','T = t + 273','T — kelvin (K), t — °C'],['O‘rtacha kinetik energiya','Ēₖ = (3/2)·k·T','k = 1,38·10⁻²³ J/K — Boltsman doimiysi'],['Doimiylar bog‘lanishi','k = R / Nₐ','R = 8,31 J/(mol·K)']],
 tip:'Formulaga temperaturani doim kelvinda qo‘ying. Masalan, 27 °C = 300 K. Ēₖ ni hisoblaganda 1,5 ni unutmang.',
 qs:[{q:'27 °C necha kelvin?',o:['246 K','300 K','327 K'],a:1},{q:'T ikki baravar ortsa, Ēₖ qanday o‘zgaradi?',o:['O‘zgarmaydi','2 marta ortadi','4 marta ortadi'],a:1},{q:'Ēₖ = 3kT/2 formulasidagi k nima?',o:['Bosim','Boltsman doimiysi','Molyar massa'],a:1}]},
{n:61,emoji:'💨',sim:'tezlik',
 imp:'Gazning tovush tezligi, gazlarning diffuziya tezligi va atmosferadan gazlarning chiqib ketishi molekulalarning tezligi bilan bog‘liq.',
 txt:['Gaz molekulalari turli tezlik bilan harakatlanadi. Hisoblash uchun o‘rtacha kvadratik tezlik ishlatiladi, u energiya bilan bog‘langan: m₀υ²/2 = 3kT/2.','Bir xil temperaturada yengil molekulalar (vodorod) og‘irlariga (kislorod) qaraganda tezroq harakatlanadi. Temperatura ortsa, tezlik ildiz ostidagi nisbatda ortadi.'],
 f:[['Molekula massasi orqali','υ = √(3kT / m₀)','m₀ — bitta molekula massasi (kg)'],['Molyar massa orqali','υ = √(3RT / M)','M — kg/mol, R = 8,31 J/(mol·K)']],
 tip:'M ni g/mol dan kg/mol ga o‘tkazing: 32 g/mol = 0,032 kg/mol. Tezlik ikki baravar ortishi uchun T ni 4 marta oshirish kerak.',
 qs:[{q:'T ni 4 marta oshirsak, υ qanday o‘zgaradi?',o:['2 marta ortadi','4 marta ortadi','O‘zgarmaydi'],a:0},{q:'Bir xil T da qaysi molekula tezroq?',o:['Og‘ir molekula','Yengil molekula','Ikkalasi bir xil'],a:1},{q:'M = 32 g/mol ni formulaga qanday qo‘yamiz?',o:['32 kg/mol','0,032 kg/mol','320 kg/mol'],a:1}]},
{n:62,emoji:'🧪',sim:null,
 imp:'Avtomobil shinasidagi bosim, ballon va ichki yonuv dvigatellaridagi gaz bosimi temperatura va konsentratsiyaga bog‘liq. Bu bog‘liqlikni shu tenglama beradi.',
 txt:['Ideal gaz bosimi uchun ikkita ifoda bor: p = (2/3)·n·Ēₖ va Ēₖ = (3/2)·kT. Ularni birlashtirsak, gaz holatining tenglamasi kelib chiqadi.','Bu tenglamaga ko‘ra bosim molekulalar konsentratsiyasi va absolyut temperaturaga to‘g‘ri proporsional. Konsentratsiya n = N / V.'],
 f:[['Gaz holatining tenglamasi','p = n·k·T','n — konsentratsiya (1/m³)'],['Boshqa ko‘rinishi','p·V = N·k·T','N — molekulalar soni']],
 tip:'Avval n = N / V ni toping, so‘ng p = nkT ga qo‘ying. T doim kelvinda bo‘lsin.',
 qs:[{q:'n o‘zgarmay, T ikki baravar ortsa, p qanday o‘zgaradi?',o:['O‘zgarmaydi','2 marta ortadi','2 marta kamayadi'],a:1},{q:'T o‘zgarmay, n ikki baravar ortsa, p qanday o‘zgaradi?',o:['2 marta ortadi','2 marta kamayadi','O‘zgarmaydi'],a:0},{q:'Konsentratsiya n qaysi formula bilan topiladi?',o:['n = N / V','n = m / V','n = N · V'],a:0}]}
);
renderList();
