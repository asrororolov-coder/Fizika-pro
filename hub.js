/* hub.js — mavzu sahifasi: sarlavha kartochkasi + 8 ta plitka (Darslik, Laboratoriya, Formulalar,
   Interaktiv dars, Taqdimot, Jamoaviy jang, Quiz, Blits). mexanika.html va molekulyar.html oxirida yuklanadi. */
(function(){
const st=document.createElement('style');
st.textContent='.tiles{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin:12px 0 14px}.tile{grid-column:span 2;border:1px solid var(--line);background:var(--card);border-radius:18px;padding:14px 6px;text-align:center;color:var(--tx)}.tile.w3{grid-column:span 3}.tile.w6{grid-column:span 6}.tile .e{font-size:26px;display:block;margin-bottom:6px}.tile b{font-size:11.5px;display:block;letter-spacing:.3px}.tile small{display:block;font-size:10.5px;color:var(--mut);margin-top:3px;padding:0 4px}.tile.on{border-color:var(--cy);box-shadow:0 0 0 2px rgba(56,189,248,.25)}.stars{text-align:center;font-size:22px;letter-spacing:6px}.stars .off{opacity:.25}.team{display:flex;gap:8px;margin:8px 0}.team div{flex:1;text-align:center;border:1px solid var(--line);border-radius:12px;padding:8px;font-weight:700;font-size:13px}.team .on{background:rgba(56,189,248,.2);border-color:var(--cy)}';
document.head.appendChild(st);

const MF=typeof TITLES!=='undefined';
const ttl=n=>MF?TITLES[n]:MT[n-1];
const dk=MF?'fpro_mf_done':'fpro_mx_done';
const isDone=n=>{try{return(JSON.parse(localStorage.getItem(dk))||[]).includes(n)}catch(e){return false}};
const card=(c,h,b)=>'<div class="card '+c+'"><h3>'+h+'</h3>'+b+'</div>';
let T=null,jj=null;

openT=function(n){
 cur=n;clearInterval(tm);if(typeof stopSim==='function')stopSim();
 T=TOPICS.find(x=>x.n===n);
 $('list').classList.add('hide');$('topic').classList.remove('hide');$('tn').textContent=n;
 const bk=document.querySelector('#topic .top button');bk.textContent='← Mavzular';bk.className='btn';
 const sec=MF?'MOLEKULYAR':'MEXANIKA';
 const tiles=[['dars','📖','Darslik','§'+n,''],['lab','🧪','Laboratoriya','Simulyatsiya',''],['form','📐','Formulalar',sec,''],
  ['int','🗂️','INTERAKTIV DARS','Konspekt · Misol · Qoidalar','w3'],['pres','📊','TAQDIMOT','Slaydlar','w3'],
  ['jang','⚔️','JAMOAVIY JANG','2 jamoa tezkor savol-javob','w3'],['quiz','🧠','QUIZ','Mavzu savollari · Yulduzlar','w3'],
  ['blits','⏱️','BLITS','60 soniyada iloji boricha ko‘p to‘g‘ri javob','w6']];
 $('tbody').innerHTML='<div class="hero"><span class="tg">'+n+'-MAVZU · '+(T.tag||sec).toUpperCase()+'</span><h2>'+ttl(n)+'</h2>'+(T.hook?'<p>⚡ '+T.hook+'</p>':'')+'</div>'
  +'<div class="stars">'+[0,1,2].map(()=>'<span class="'+(isDone(n)?'':'off')+'">⭐</span>').join('')+'</div>'
  +'<div class="tiles">'+tiles.map(t=>'<button class="tile '+t[4]+'" data-s="'+t[0]+'" onclick="hub(\''+t[0]+'\')"><span class="e">'+t[1]+'</span><b>'+t[2]+'</b><small>'+t[3]+'</small></button>').join('')+'</div><div id="panel"></div>';
 hub('dars');scrollTo(0,0);
};

window.hub=function(s){
 clearInterval(tm);if(typeof stopSim==='function')stopSim();
 document.querySelectorAll('.tile').forEach(x=>x.classList.toggle('on',x.dataset.s===s));
 const t=T,lec=t.lec||t.txt;let h='';
 if(s==='dars')h=(t.imp?card('imp','🌍 Amaliy ahamiyati','<p>'+t.imp+'</p>'):'')+card('','📖 Maruza',lec.map(x=>'<p>'+x+'</p>').join(''));
 else if(s==='lab'){
  if(t.sim&&typeof SIMS!=='undefined'){const S=SIMS[t.sim];h=card('','🧪 Simulyatsiya','<canvas id="cv" width="700" height="420"></canvas><div class="sl">'+S.sl.map(x=>'<label>'+x.n+'<b id="v-'+x.k+'">'+x.v+' '+x.u+'</b></label><input type="range" min="'+x.min+'" max="'+x.max+'" step="'+x.st+'" value="'+x.v+'" oninput="onSl(\''+x.k+'\',\''+x.u+'\',this.value)">').join('')+'</div>')}
  else h=card('','🧪 Laboratoriya','<p>Bu mavzu uchun alohida simulyatsiya tez orada qo‘shiladi. Hozircha umumiy virtual laboratoriyadan foydalaning.</p><a class="btn" style="display:block;text-align:center" href="lab.html">Virtual laboratoriyaga o‘tish</a>')}
 else if(s==='form')h=card('','📐 Formulalar',t.f.map(x=>'<div class="fm"><small>'+x[0]+'</small><div>'+x[1]+'</div><span>'+x[2]+'</span></div>').join(''));
 else if(s==='int')h=(t.key?card('','🗂️ Konspekt-varaq','<ul>'+t.key.map(x=>'<li>'+x+'</li>').join('')+'</ul>'):'')+(t.ex?card('ex','💡 Masala namunasi','<p><b>'+t.ex[0]+'</b></p><p>'+t.ex[1]+'</p>'):t.tip?card('ex','💡 Masala yechishda','<p>'+t.tip+'</p>'):'');
 else if(s==='pres')h=t.pres?card('','📊 Taqdimot','<a class="btn" style="display:block;text-align:center" href="'+t.pres+'" target="_blank">🎞 Taqdimotni ochish</a>'):card('','📊 Taqdimot','<p>Bu mavzu uchun taqdimot tez orada qo‘shiladi.</p>');
 else if(s==='jang')h='<div class="card" id="jj"><h3>⚔️ Jamoaviy jang</h3><p>Ikki jamoa bitta telefonda navbatma-navbat javob beradi. Har bir to‘g‘ri javob — 1 ball. Savollar soni: '+Math.min(10,t.qs.length)+'.</p><button class="go" onclick="jangStart()">Jangni boshlash</button></div>';
 else if(s==='quiz')h='<div class="card" id="quiz"><h3>📝 Mavzu testi</h3><p>'+t.qs.length+' ta savol. 80% va undan yuqori natija uchun +5 📚 va yulduzlar.</p><button class="go" onclick="startQ(false)">Testni boshlash</button></div>';
 else if(s==='blits')h='<div class="card" id="quiz"></div>';
 $('panel').innerHTML=h;
 if(s==='lab'&&t.sim&&typeof runSim==='function')runSim(t.sim);
 if(s==='blits')startQ(true);
};

function jangR(){const P=$('jj');
 if(jj.i>=jj.q.length){const w=jj.s[0]===jj.s[1]?'Durang!':jj.s[0]>jj.s[1]?'1-jamoa g‘olib!':'2-jamoa g‘olib!';
  P.innerHTML='<h3>🏁 '+w+'</h3><div class="team"><div>1-jamoa: '+jj.s[0]+'</div><div>2-jamoa: '+jj.s[1]+'</div></div><button class="go" onclick="jangStart()">🔄 Qayta o‘ynash</button>';return}
 const q=jj.q[jj.i];
 P.innerHTML='<div class="team"><div class="'+(jj.turn?'':'on')+'">1-jamoa: '+jj.s[0]+'</div><div class="'+(jj.turn?'on':'')+'">2-jamoa: '+jj.s[1]+'</div></div><p><b>'+(jj.turn+1)+'-jamoa javob beradi · savol '+(jj.i+1)+'/'+jj.q.length+'</b></p><p>'+q.q+'</p>'+q.o.map((o,k)=>'<button class="opt" onclick="jangA('+k+')">'+'ABC'[k]+'. '+o+'</button>').join('');
}
window.jangStart=function(){jj={i:0,s:[0,0],turn:0,q:[...T.qs].sort(()=>Math.random()-.5).slice(0,10)};jangR()};
window.jangA=function(k){const q=jj.q[jj.i],bs=document.querySelectorAll('#jj .opt');if(bs[0].disabled)return;
 bs.forEach((b,x)=>{b.disabled=true;if(x===q.a)b.classList.add('ok');else if(x===k)b.classList.add('no')});
 if(k===q.a)jj.s[jj.turn]++;
 setTimeout(()=>{jj.i++;jj.turn=1-jj.turn;jangR()},900)};
})();
