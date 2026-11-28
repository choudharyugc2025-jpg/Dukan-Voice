
const KEY='dukaanvoice.v1',$=s=>document.querySelector(s);
const TYPES={sale:{l:'Cash sale',i:'cart',sec:'sales',d:1},credit:{l:'Udhaar diya',i:'up',sec:'udhaar',d:1},payment:{l:'Udhaar wapas mila',i:'down',sec:'udhaar',d:1},expense:{l:'Kharcha',i:'wallet',sec:'expenses',d:-1},stock:{l:'Maal kharida',i:'box',sec:'inventory',d:-1}};
const IC={home:'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2Z"/>',chev:'<path d="m9 18 6-6-6-6"/>',back:'<path d="m15 18-6-6 6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',stop:'<rect width="14" height="14" x="5" y="5" rx="2"/>',cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',box:'<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',up:'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',down:'<path d="M17 7 7 17"/><path d="M17 17H7V7"/>',pen:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',vol:'<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',ok:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',store:'<path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M9 22v-5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v5"/><path d="M2 7h20v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-2-.8 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2Z"/>'};
const ic=(n,z=20)=>`<svg class="ic" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const isToday=ts=>new Date(ts).toDateString()===new Date().toDateString();
const weekStart=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()};

/* ---------- data ---------- */
function seed(){const n=Date.now(),M=6e4,D=864e5;const t=(type,name,item,amount,ago)=>({id:uid(),type,name,item,amount,ts:n-ago});
 return[t('credit','Ramesh','Aata, dal, chawal',800,3*D),t('payment','Ramesh','',300,2*D),
 t('credit','Sunita Devi','Cheeni, chai patti',450,4*D),t('credit','Sunita Verma','Mahine ka raashan',1200,5*D),
 t('credit','Mohan Lal','Tel, namak',650,D),t('stock','','Aata, tel',3200,2*D),t('expense','','Bijli bill',400,D+3e6),
 t('sale','','',1800,100*M),t('sale','','',950,70*M),t('credit','Geeta Devi','Biscuit, doodh',220,45*M),
 t('expense','','Chai-nashta',150,30*M),t('stock','','Biscuit',900,20*M)]}
let S={txns:[]},apiReady=true;
const api=async(path,options={})=>{const res=await fetch(path,{headers:{'Content-Type':'application/json',...(options.headers||{})},...options});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.error||'Server se baat nahi ho paayi.');return data};
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
async function loadEntries(){try{const data=await api('/api/transactions?limit=1000');S={txns:data.transactions||[]};apiReady=true;persist()}catch(err){apiReady=false;try{const cache=localStorage.getItem(KEY);if(cache)S=JSON.parse(cache)}catch(e){};console.error('[DukaanVoice] Entries load nahi hue:',err);$('#banner').style.display='block';$('#banner').textContent='Server se connection nahi hai. Purana saved hisaab dikh raha hai; naye badlaav save nahi honge.'}}
function balances(list=S.txns){const b={};list.forEach(t=>{if(t.type==='credit')b[t.name]=(b[t.name]||0)+t.amount;if(t.type==='payment')b[t.name]=(b[t.name]||0)-t.amount});return b}
const sum=(types,from)=>S.txns.filter(t=>types.includes(t.type)&&t.ts>=from).reduce((a,t)=>a+t.amount,0);
const dayStart=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const owed=()=>Object.entries(balances()).filter(([,v])=>v>0);
const known=n=>Object.keys(balances()).find(k=>k.toLowerCase()===String(n).toLowerCase());

/* ---------- parsing (Hindi / Hinglish / English) ---------- */
const MAP={'आज':'aaj','उधार':'udhaar','वापस':'wapas','खर्च':'kharcha','खर्चा':'kharcha','खरीद':'kharida','खरीदा':'kharida','माल':'maal','सामान':'samaan','बिक्री':'sale','सेल':'sale','कितना':'kitna','कितनी':'kitna','कितने':'kitna','बाकी':'baaki','हफ्ते':'hafte','हफ़्ते':'hafte','रुपये':'rupaye','रुपए':'rupaye','रुपया':'rupaye','को':'ko','ने':'ne','से':'se','का':'ka','की':'ki','दिया':'diya','दिये':'diya','दिए':'diya','किया':'kar','कर':'kar','हुई':'hui','हुआ':'hua','है':'hai','बेचा':'becha','जमा':'jama','बिजली':'bijli','किराया':'kiraya','रमेश':'ramesh','सुनीता':'sunita','मोहन':'mohan','लाल':'lal','गीता':'geeta','देवी':'devi','वर्मा':'verma','पांच':'paanch','पाँच':'paanch','दो':'do','तीन':'teen','चार':'chaar','दस':'das','बीस':'bees','पचास':'pachas','सौ':'sau','हज़ार':'hazaar','हजार':'hazaar'};
const NUM={ek:1,do:2,teen:3,char:4,chaar:4,paanch:5,panch:5,das:10,bees:20,tees:30,chalis:40,pachas:50,sau:100,hazar:1000,hazaar:1000};
const ITEMS=['aata','dal','chawal','tel','cheeni','biscuit','doodh','namak','bijli','kiraya','salary','chai','samaan','maal'];
const STOP=new Set(['aaj','kal','maine','mene','humne','usne','rupaye','samaan','maal','ek','is','us']);
function toks(raw){return raw.toLowerCase().replace(/[०-९]/g,d=>'०१२३४५६७८९'.indexOf(d)).replace(/(\d),(\d)/g,'$1$2').replace(/₹|rs\.?/g,' ').replace(/[.,!?।]/g,' ').split(/\s+/).filter(Boolean).map(w=>MAP[w]||w)}
function amount(tk){const n=tk.find(w=>/^\d+(\.\d+)?$/.test(w));if(n)return+n;
 let tot=0,cur=0,hit=false;for(const w of tk){const v=NUM[w];if(v==null)continue;if(v===100){cur=(cur||1)*100;hit=true}else if(v===1000){tot+=(cur||1)*1000;cur=0;hit=true}else cur+=v}return hit?tot+cur:0}
function findCust(tk){const names=[...new Set(S.txns.map(t=>t.name).filter(Boolean))];let best=0,res=[];
 for(const n of names){const sc=n.toLowerCase().split(' ').filter(w=>w.length>2&&tk.includes(w)).length;if(sc>best){best=sc;res=[n]}else if(sc&&sc===best)res.push(n)}return res}
function parse(raw){const tk=toks(raw),s=' '+tk.join(' ')+' ',has=r=>r.test(s);
 if(has(/ (kitn[aie]|how|total) /)||has(/ baaki hai /))return{kind:'q',s,m:findCust(tk)};
 let type=null;
 if(has(/ (wapas|vapas|chuka\w*|jama|lautaya|paid|returned|repaid) /))type='payment';
 else if(has(/ (udhaar|udhar|credit) /))type='credit';
 else if(has(/ (maal|kharida|kharidi|kharide|stock|purchase|bought|restock) /))type='stock';
 else if(has(/ (kharcha|kharch|expense|bill|kiraya|rent|bijli|salary|spent) /))type='expense';
 else if(has(/ (sale|sales|bikri|bika|bike|becha|bech|sold) /))type='sale';
 if(!type||(type==='credit'&&has(/ kharid/)))return{kind:'unclear'};
 const cp=type==='credit'||type==='payment';let m=cp?findCust(tk):[],nn='';
 if(cp&&!m.length){const i=tk.findIndex((w,k)=>/^(ko|ne|se)$/.test(tk[k+1]||'')&&!STOP.has(w)&&!/^\d/.test(w));if(i>=0)nn=cap(tk[i])}
 return{kind:'txn',type,amount:amount(tk),item:ITEMS.find(i=>tk.includes(i))||'',m,nn}}

/* ---------- speech ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let lang='hi-IN',rec=null,listening=false,lastSpoken='',HEAD='',committing=false;
const canTTS='speechSynthesis' in window;
function speak(t){lastSpoken=t;if(!canTTS)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/₹([\d,]+)/g,'$1 rupaye'));u.lang=lang;speechSynthesis.speak(u)}catch(e){}}
function setState(t){$('#mstate').textContent=t}
function micUI(on){listening=on;$('#mic').setAttribute('aria-pressed',on);$('#mic').innerHTML=ic(on?'stop':'mic',46)}
function toggleMic(){
 if(listening){rec&&rec.stop();return}
 if(!SR)return show(card('Is browser mein voice nahi chalegi','Voice ke liye Chrome ya Edge use karein. Abhi neeche likhkar ya sample button dabakar try kar sakte hain.','err')+samples());
 if(!navigator.onLine)return show(card('Internet nahi hai','Bolkar entry ke liye internet chahiye. Neeche likhkar entry kar sakte hain.','err'));
 let text='',error='';rec=new SR();rec.lang=lang;rec.interimResults=true;rec.continuous=false;
 setState('Mic ki permission maangi ja rahi hai…');
 rec.onstart=()=>{micUI(true);setState('Sun raha hoon… boliye');show('')};
 rec.onresult=e=>{text=[...e.results].map(r=>r[0].transcript).join(' ');show(`<p class="heard" aria-live="polite">Sun raha hoon: “${esc(text)}”</p>`)};
 rec.onerror=e=>{error=e.error};
 rec.onend=()=>{micUI(false);setState('Mic dabayein aur boliye');
  if(error==='not-allowed'||error==='service-not-allowed')return show(card('Mic ki permission band hai','Browser ke address bar mein 🔒 dabakar Microphone ko “Allow” karein, phir dobara try karein. Tab tak neeche likhkar entry karein.','err'));
  if(error==='audio-capture')return show(card('Mic nahi mila','Is device mein microphone nahi mil raha. Likhkar entry karein.','err'));
  if(error==='network')return show(card('Internet ki dikkat','Voice pehchaan ke liye internet chahiye. Likhkar try karein.','err'));
  if(text.trim())return handle(text);
  show(card('Kuch sunai nahi diya','Mic ke paas thoda zor se boliye aur dobara dabayein.','err')+samples())};
 try{rec.start()}catch(e){setState('Mic abhi shuru nahi ho paya, dobara dabayein')}}

/* ---------- panel helpers ---------- */
const card=(h,p,cls='')=>`<div class="card ${cls}"><div class="q">${cls==='err'?ic('alert',22):cls==='ok'?ic('ok',22):''}<span>${h}</span></div><p style="margin:0">${p}</p></div>`;
function show(html){const p=$('#panel');p.innerHTML=(HEAD||'')+html;if(html)p.scrollIntoView({block:'nearest',behavior:'smooth'})}
const SAMPLES=['Aaj Ramesh ko 500 rupaye ka samaan udhaar diya','Ramesh ne 200 rupaye wapas kar diye','Aaj 2000 rupaye ka maal kharida','Aaj 1500 rupaye ki sale hui','Aaj kitni sale hui?','Ramesh ka kitna udhaar baaki hai?','Is hafte kitna kharcha hua?','Sunita ko 300 udhaar diya','Ramesh ko udhaar diya'];
function samples(){return`<div class="chips" aria-label="Sample phrases">${SAMPLES.map(s=>`<button class="chip" data-a="say" data-t="${esc(s)}">${esc(s)}</button>`).join('')}</div>`}
async function handle(raw){raw=raw.trim();if(!raw)return;HEAD=`<p class="heard">Maine suna: “${esc(raw)}”</p>`;let p;
 try{p=await api('/api/voice/parse',{method:'POST',body:JSON.stringify({text:raw,lang})})}catch(err){return show(card('Server se baat nahi ho paayi',esc(err.message)+' Aap manual entry try kar sakte hain.','err')+samples())}
 if(p.kind==='q'){const local=parse(raw);return answer({...local,m:p.candidates||local.m})}
 if(p.kind==='unclear')return show(card('Samajh nahi aaya 🙏','Thoda chhota aur saaf boliye, jaise “Aaj 1500 rupaye ki sale hui”. Kuch bhi save nahi hua.','err')+samples());
 if(p.kind!=='txn'||!p.type)return show(card('Entry samajh nahi aayi','Sample phrase dabayein ya manual entry likhein. Kuch save nahi hua.','err')+samples());
 const matches=p.candidates||[];review({id:uid(),type:p.type,name:p.name||'',item:cap(p.item||''),amount:Number(p.amount)||0,raw_text:raw}, {m:matches,nn:p.name||''})}

/* ---------- review → confirm ---------- */
function review(d,p={}){const cp=d.type==='credit'||d.type==='payment';
 if(!(d.amount>0))return show(`<div class="card"><div class="q">Kitne rupaye?</div><p>Amount saaf sunai nahi diya. Kuch save nahi hua.</p><div class="row"><input id="fa" type="number" inputmode="numeric" min="1" aria-label="Amount rupaye mein" placeholder="₹"><button class="primary" data-a="amt">Aage</button></div></div>`,window._d=d);
 if(cp&&!d.name){const opts=p.m&&p.m.length>1?p.m:owed().map(x=>x[0]);
  const msg=p.m&&p.m.length>1?'Kaun sa customer? Is naam ke kai log hain.':p.nn?`“${esc(p.nn)}” naam ka customer nahi mila. Kaun hai?`:'Kis customer ka? Naam nahi sunai diya.';
  window._d=d;return show(`<div class="card"><div class="q">${msg}</div><div class="chips">${opts.map(n=>`<button class="chip" data-a="pick" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>${d.type==='credit'?`<div class="row" style="margin-top:10px"><input id="fn" aria-label="Naya customer ka naam" placeholder="Ya naya naam likhein"><button class="primary" data-a="nm">Aage</button></div>`:''}</div>`)}
 if(cp){const k=known(d.name);if(k)d.name=k;else if(d.type==='payment')return review({...d,name:''},{nn:d.name});else d.name=cap(d.name.trim())}
 const err=check(d);if(err)return show(card('Ye payment nahi likh sakte',esc(err)+' Kuch save nahi hua.','err'));
 window._d=d;confirmCard(d)}
function check(d){if(d.type!=='payment')return null;const b=balances()[d.name]||0;
 return d.amount>b?(b>0?`${d.name} ka sirf ${money(b)} baaki hai, ${money(d.amount)} zyada hai.`:`${d.name} ka koi udhaar baaki nahi hai.`):null}
function confirmCard(d){const m=money(d.amount),n=esc(d.name),b=balances()[d.name]||0,isNew=d.type==='credit'&&!known(d.name);
 const Q={credit:`${n} ke naam ${m} ka udhaar add kar doon?`,payment:`${n} se ${m} wapas mile — likh doon?`,sale:`${m} ki sale likh doon?`,expense:`${m} ka kharcha likh doon?`,stock:`${m} ka maal kharida — stock mein likh doon?`}[d.type];
 const after=d.type==='credit'?b+d.amount:b-d.amount;
 show(`<div class="card" role="group" aria-label="Entry ki jaanch"><div class="eyebrow">Save karne se pehle dekhein</div><div class="q">${Q}</div><dl>
 <dt>Kya</dt><dd>${ic(TYPES[d.type].i,18)}${TYPES[d.type].l}</dd>
 ${d.name?`<dt>Customer</dt><dd>${n}${isNew?' (naya)':''}</dd>`:''}${d.item?`<dt>Samaan</dt><dd>${esc(d.item)}</dd>`:''}
 <dt>Rakam</dt><dd>${m}</dd>${d.name?`<dt>Baad mein baaki</dt><dd>${money(after)}</dd>`:''}</dl>
 <div class="btns"><button class="primary" data-a="ok">${ic('check',20)} Haan, save karo</button><button data-a="edit">${ic('pen',18)} Badlo</button><button class="warn" data-a="no">${ic('x',18)} Raddh</button></div></div>`)}
async function commit(btn){const d=window._d;if(!d||committing||S.txns.some(t=>t.id===d.id))return;committing=true;btn.disabled=true;
 const err=check(d);if(err){committing=false;return show(card('Ye payment nahi likh sakte',esc(err),'err'))}
 try{const result=await api('/api/transactions',{method:'POST',body:JSON.stringify(d)});S.txns.unshift(result.transaction);persist();committing=false;const b=balances()[d.name]||0,m=money(d.amount);
 const msg={credit:`Ho gaya! ${d.name} ka ab ${money(b)} baaki hai.`,payment:`Ho gaya! ${d.name} ka ab ${money(b)} baaki hai.`,sale:`Ho gaya! ${m} ki sale likh li.`,expense:`Ho gaya! ${m} ka kharcha likh liya.`,stock:`Ho gaya! ${m} ka maal stock mein likh liya.`}[d.type];
 HEAD='';window._d=null;show(`<div class="card ok"><div class="q">${ic('ok',24)}<span>${esc(msg)}</span></div><button data-a="replay">${ic('vol',18)} Phir se suno</button></div>`);speak(msg);render()
 }catch(error){committing=false;btn.disabled=false;show(card('Save nahi ho paya',esc(error.message)+' Entry database mein save nahi hui.','err'))}}

/* ---------- questions ---------- */
function answer(p,forName){const s=p.s,m=forName?[forName]:p.m,wk=/ (hafte|hafta|week) /.test(s),from=wk?weekStart():dayStart(),per=wk?'Is hafte':'Aaj';let t;
 if(m.length>1)return show(`<div class="card"><div class="q">Kiska udhaar? Kai naam milte hain.</div><div class="chips">${m.map(n=>`<button class="chip" data-a="bal" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>`);
 if(m.length===1&&(forName||/ (udhaar|udhar|baaki|credit) /.test(s))){const b=balances()[m[0]]||0;t=b>0?`${m[0]} ka ${money(b)} udhaar baaki hai.`:`${m[0]} ka koi udhaar baaki nahi hai.`}
 else if(/ (udhaar|udhar|baaki|credit) /.test(s)){const o=owed();t=o.length?`Sabka milakar ${money(o.reduce((a,x)=>a+x[1],0))} udhaar baaki hai (${o.length} log).`:'Abhi kisi ka udhaar baaki nahi hai.'}
 else if(/ (kharcha|kharch|expense|spent) /.test(s))t=`${per} ${money(sum(['expense'],from))} ka kharcha hua.`;
 else if(/ (sale|sales|bikri|bika|becha) /.test(s)){const c=sum(['sale'],from),u=sum(['credit'],from);t=`${per} ${money(c+u)} ki sale hui (cash ${money(c)}, udhaar ${money(u)}).`}
 else if(/ (maal|stock|kharida) /.test(s))t=`${per} ${money(sum(['stock'],from))} ka maal kharida gaya.`;
 else return show(card('Ye sawaal samajh nahi aaya','Poochhiye: “Aaj kitni sale hui?”, “Ramesh ka kitna udhaar baaki hai?” ya “Is hafte kitna kharcha hua?”','err')+samples());
 show(`<div class="card ok"><div class="eyebrow">Jawaab</div><div class="q">${esc(t)}</div>${canTTS?'<button data-a="replay">'+ic('vol',18)+' Phir se suno</button>':'<small>Is browser mein bolkar sunana available nahi.</small>'}</div>`);speak(t)}

/* ---------- separate pages ---------- */
const PG={
 sales:{ic:'cart',h:'Sales',hi:'बिक्री · Bikri',types:['sale','credit'],nu:'sale',nl:'Nayi sale likhein'},
 udhaar:{ic:'book',h:'Udhaar',hi:'उधार खाता · Baaki / wapas',types:['credit','payment'],nu:'credit',nl:'Naya udhaar likhein'},
 expenses:{ic:'wallet',h:'Expenses',hi:'खर्चा · Kharcha',types:['expense'],nu:'expense',nl:'Naya kharcha likhein'},
 inventory:{ic:'box',h:'Inventory',hi:'माल · Stock',types:['stock'],nu:'stock',nl:'Maal kharida likhein'}
};
let route='home';const OPEN=new Set();
const monthFrom=()=>dayStart()-29*864e5;
const EMPTY='<div class="empty">Abhi koi entry nahi. Mic dabakar ya “likhein” button se pehli entry karein.</div>';
function dayLabel(ts){const t=new Date();t.setHours(0,0,0,0);const d=new Date(ts);d.setHours(0,0,0,0);const n=Math.round((t-d)/864e5);
 return n===0?'Aaj':n===1?'Kal':new Date(ts).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}
function row(t){const T=TYPES[t.type],tm=isToday(t.ts)?'Aaj '+new Date(t.ts).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'}):new Date(t.ts).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
 return`<div class="item"><span class="ico ${T.d>0?'in':'out'}">${ic(T.i,19)}</span><div class="t"><b>${T.l}${t.name?' · '+esc(t.name):''}</b><small>${[t.item,tm].filter(Boolean).map(esc).join(' · ')}</small></div><span class="amt ${T.d>0?'in':'out'}">${money(t.amount)}</span><button data-a="hist" data-id="${t.id}" aria-label="${T.l} ${money(t.amount)} badlein">${ic('pen',16)} Badlo</button></div>`}
function grouped(list,tot){if(!list.length)return EMPTY;const g=[];
 list.forEach(t=>{const l=dayLabel(t.ts),x=g[g.length-1];if(x&&x.l===l)x.i.push(t);else g.push({l,i:[t]})});
 return g.map(x=>`<div class="dayh"><span>${x.l}</span>${tot?`<span>${money(x.i.reduce((a,t)=>a+t.amount,0))}</span>`:''}</div>`+x.i.map(row).join('')).join('')}
function weekBars(types){const D=864e5,t0=dayStart(),days=[];
 for(let i=6;i>=0;i--){const s=t0-i*D;days.push({s,v:S.txns.filter(t=>types.includes(t.type)&&t.ts>=s&&t.ts<s+D).reduce((a,t)=>a+t.amount,0)})}
 const mx=Math.max(...days.map(d=>d.v),1),k=v=>v?'₹'+(v>=1000?+(v/1000).toFixed(1)+'k':v):'';
 return`<div class="card"><div class="eyebrow">Pichhle 7 din</div><div class="bars">${days.map((d,i)=>`<div class="bcol${i===6?' now':''}"><span class="bv">${k(d.v)}</span><div class="btrack"><i style="height:${d.v?Math.max(d.v/mx*100,5):2}%"></i></div><span class="bd">${i===6?'Aaj':new Date(d.s).toLocaleDateString('en-IN',{weekday:'short'})}</span></div>`).join('')}</div></div>`}
function breakdown(types,from,title){const m={};
 S.txns.filter(t=>types.includes(t.type)&&t.ts>=from).forEach(t=>{const k=cap((t.item||'').trim())||'Anya';m[k]=(m[k]||0)+t.amount});
 const a=Object.entries(m).sort((x,y)=>y[1]-x[1]);if(!a.length)return'';const mx=a[0][1],tot=a.reduce((s,x)=>s+x[1],0);
 return`<h2>${title}</h2><div class="card">${a.slice(0,6).map(([k,v])=>`<div class="brk"><div class="bl"><b>${esc(k)}</b><span>${money(v)} · ${Math.round(v/tot*100)}%</span></div><div class="track"><i style="width:${v/mx*100}%"></i></div></div>`).join('')}</div>`}
function phero(p,lab,val,subs){return`<section class="phero"><div class="ptop"><span class="tile">${ic(p.ic,26)}</span><div><p class="pk">${p.hi}</p><h1>${p.h}</h1></div></div><p class="plab">${lab}</p><b class="pval">${val}</b><div class="psubs">${subs.map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</div></section>`}
const newBtn=p=>`<button class="primary newbtn" data-a="new" data-t="${p.nu}">${ic('plus',20)} ${p.nl}</button>`;
function pageHTML(r){const p=PG[r],ty=p.types,wk=weekStart(),m=monthFrom(),td=dayStart();
 const all=S.txns.filter(t=>ty.includes(t.type)).sort((a,b)=>b.ts-a.ts).slice(0,60);let h='';
 if(r==='sales'){const mc=sum(['sale'],m),mu=sum(['credit'],m),pc=mc+mu?Math.round(mc/(mc+mu)*100):0;
  h=phero(p,'Aaj ki sale',money(sum(ty,td)),[['Is hafte',money(sum(ty,wk))],['Pichhle 30 din',money(mc+mu)]])+newBtn(p)+weekBars(ty)
   +`<div class="card"><div class="eyebrow">Pichhle 30 din · cash vs udhaar</div><div class="split" role="img" aria-label="Cash ${pc} percent, udhaar ${100-pc} percent"><i style="width:${pc}%"></i></div><div class="legend"><span><u style="background:#2f6b4a"></u>Cash ${money(mc)}</span><span><u style="background:var(--gold)"></u>Udhaar ${money(mu)}</span></div></div>`
   +`<h2>Saari bikri</h2>`+grouped(all,true)}
 else if(r==='udhaar'){const b=balances(),names=[...new Set(S.txns.map(t=>t.name).filter(Boolean))],
   open=names.filter(n=>b[n]>0).sort((x,y)=>b[y]-b[x]),clear=names.filter(n=>!(b[n]>0)),tot=open.reduce((a,n)=>a+b[n],0);
  const cust=n=>{const bal=b[n]||0,hist=S.txns.filter(t=>t.name===n&&(t.type==='credit'||t.type==='payment')).sort((a,c)=>c.ts-a.ts);
   return`<details class="cust" data-n="${esc(n)}" ${OPEN.has(n)?'open':''}><summary><span class="mono" aria-hidden="true">${esc(n[0])}</span><div class="t"><b>${esc(n)}</b><small>${hist.length?'Aakhri entry: '+dayLabel(hist[0].ts):''}</small></div><span class="amt ${bal>0?'out':'in'}">${bal>0?money(bal):'Saaf'}</span><span class="chev">${ic('chev',18)}</span></summary><div class="cbody">${hist.map(row).join('')}<div class="btns">${bal>0?`<button class="primary" data-a="new" data-t="payment" data-n="${esc(n)}">${ic('down',18)} Wapas mila</button>`:''}<button data-a="new" data-t="credit" data-n="${esc(n)}">${ic('up',18)} Udhaar diya</button></div></div></details>`};
  h=phero(p,`Kul udhaar baaki · ${open.length} log`,money(tot),[['Is hafte diya',money(sum(['credit'],wk))],['Is hafte wapas mila',money(sum(['payment'],wk))]])+newBtn(p)
   +`<h2>Kiska kitna baaki</h2>`+(open.length?open.map(cust).join(''):'<div class="empty">Kisi ka udhaar baaki nahi 🙏</div>')
   +(clear.length?`<h2>Hisaab saaf</h2>`+clear.map(cust).join(''):'')}
 else if(r==='expenses'){
  h=phero(p,'Aaj ka kharcha',money(sum(ty,td)),[['Is hafte',money(sum(ty,wk))],['Pichhle 30 din',money(sum(ty,m))]])+newBtn(p)+weekBars(ty)
   +breakdown(ty,m,'Kahan kharch hua')+`<h2>Saare kharche</h2>`+grouped(all,true)}
 else{
  h=phero(p,'Aaj ka maal kharida',money(sum(ty,td)),[['Is hafte',money(sum(ty,wk))],['Pichhle 30 din',money(sum(ty,m))]])+newBtn(p)+weekBars(ty)
   +breakdown(ty,m,'Kya kharida')+`<h2>Saari kharidari</h2>`+grouped(all,true)}
 return h}

function render(){
 $('#s-sale').textContent=money(sum(['sale','credit'],dayStart()));$('#s-exp').textContent=money(sum(['expense'],dayStart()));
 $('#s-ud').textContent=money(owed().reduce((a,x)=>a+x[1],0));
 const st=S.txns.filter(t=>t.type==='stock'&&isToday(t.ts));$('#s-stk').innerHTML=st.length+' <small>entry · '+money(st.reduce((a,t)=>a+t.amount,0))+'</small>';
 if(route==='home'){const l=S.txns.slice().sort((a,b)=>b.ts-a.ts).slice(0,10);$('#recent').innerHTML='<h2>Haal ki entries</h2>'+(l.length?l.map(row).join(''):EMPTY)}
 else $('#pbody').innerHTML=pageHTML(route)}
function applyRoute(){const h=location.hash.slice(1),home=!PG[h];route=home?'home':h;HEAD='';window._d=null;
 const pn=$('#panel');pn.innerHTML='';$(home?'#hslot':'#pslot').appendChild(pn);
 $('#v-home').hidden=!home;$('#v-page').hidden=home;
 const v=home?$('#v-home'):$('#v-page');v.classList.remove('view');void v.offsetWidth;v.classList.add('view');
 document.querySelectorAll('.bnav [data-go]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===route));
 document.title=home?'DukaanVoice – दुकान की आवाज़':PG[route].h+' · DukaanVoice';
 render();window.scrollTo(0,0);
 const t=v.querySelector('h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.cust'))d.open?OPEN.add(d.dataset.n):OPEN.delete(d.dataset.n)},true);

/* ---------- edit dialog (history + draft + manual) ---------- */
function openForm(d,mode){const dlg=$('#dlg');
 dlg.innerHTML=`<div class="q">${mode==='hist'?'Entry badlein':'Entry theek karein'}</div>
 <label for="f-t">Kya hua</label><select id="f-t">${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${k===d.type?'selected':''}>${v.l}</option>`).join('')}</select>
 <label for="f-n">Customer (udhaar/payment ke liye)</label><input id="f-n" list="cl" value="${esc(d.name)}"><datalist id="cl">${[...new Set(S.txns.map(t=>t.name).filter(Boolean))].map(n=>`<option value="${esc(n)}">`).join('')}</datalist>
 <label for="f-i">Samaan / detail</label><input id="f-i" value="${esc(d.item)}">
 <label for="f-a">Rakam (₹)</label><input id="f-a" type="number" inputmode="numeric" min="1" value="${d.amount||''}">
 <p id="f-e" role="alert" class="out" style="font-weight:600"></p>
 <div class="btns"><button class="primary" id="f-s">Theek hai</button><button id="f-c">Band karein</button>${mode==='hist'?'<button class="warn" id="f-d">'+ic('trash',16)+' Hatao</button>':''}</div>`;
 const read=()=>{const type=$('#f-t').value,cp=type==='credit'||type==='payment',name=cp?$('#f-n').value.trim():'';return{...d,type,name:name&&(known(name)||cap(name)),item:$('#f-i').value.trim(),amount:+$('#f-a').value}};
 const bad=n=>{$('#f-e').textContent=n};
 $('#f-c').onclick=()=>dlg.close();
 $('#f-s').onclick=async()=>{const n=read();const cp=n.type==='credit'||n.type==='payment';
  if(!(n.amount>0))return bad('Sahi rakam likhein.');if(cp&&!n.name)return bad('Customer ka naam likhein.');
  if(mode==='draft'){dlg.close();return review(n)}
  const list=S.txns.map(t=>t.id===n.id?n:t),neg=Object.entries(balances(list)).find(x=>x[1]<0);
  if(neg)return bad(`Isse ${neg[0]} ka hisaab minus (${money(neg[1])}) ho jayega. Pehle dusri entry theek karein.`);
  try{const result=await api('/api/transactions/'+encodeURIComponent(n.id),{method:'PATCH',body:JSON.stringify({type:n.type,name:n.name||null,item:n.item,amount:n.amount})});S.txns=S.txns.map(t=>t.id===n.id?result.transaction:n);persist();dlg.close();render()}catch(error){bad(error.message+' Badlaav save nahi hua.')}};
 if(mode==='hist')$('#f-d').onclick=async()=>{const list=S.txns.filter(t=>t.id!==d.id),neg=Object.entries(balances(list)).find(x=>x[1]<0);
  if(neg)return bad(`Hatane se ${neg[0]} ka hisaab minus ho jayega. Pehle uski payment entry dekhein.`);
  if(!confirm('Pakka hatana hai?'))return;try{await api('/api/transactions/'+encodeURIComponent(d.id),{method:'DELETE'});S.txns=list;persist();dlg.close();render()}catch(error){bad(error.message+' Entry nahi hatayi gayi.')}};
 dlg.showModal()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-go]');if(!b)return;
 if(b.dataset.go){const g=b.dataset.go;if(g===route)return scrollTo({top:0,behavior:'smooth'});location.hash=g;return}
 const a=b.dataset.a,d=window._d;
 if(a==='new'){window._d={id:uid(),type:b.dataset.t,name:b.dataset.n||'',item:'',amount:0};return openForm(window._d,'draft')}
 if(a==='say'){$('#txt').value='';return handle(b.dataset.t)}
 if(a==='ok')return commit(b);
 if(a==='edit')return openForm(d,'draft');
 if(a==='no'){HEAD='';window._d=null;return show(card('Theek hai, raddh kiya','Kuch save nahi hua.'))}
 if(a==='replay')return speak(lastSpoken);
 if(a==='pick'){d.name=b.dataset.n;return review(d)}
 if(a==='bal')return answer({s:' udhaar ',m:[b.dataset.n]},b.dataset.n);
 if(a==='amt'){d.amount=+$('#fa').value;return review(d)}
 if(a==='nm'){d.name=$('#fn').value.trim();return d.name?review(d):$('#fn').focus()}
 if(a==='hist')return openForm(S.txns.find(t=>t.id===b.dataset.id),'hist')});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;
 if(e.target.id==='fa')$('[data-a=amt]').click();if(e.target.id==='fn')$('[data-a=nm]').click();if(e.target.id==='txt')$('#send').click()});
$('#mic').onclick=toggleMic;
$('#send').onclick=()=>{const v=$('#txt').value;$('#txt').value='';handle(v)};
$('#l-hi').onclick=()=>setLang('hi-IN');$('#l-en').onclick=()=>setLang('en-IN');
function setLang(l){lang=l;$('#l-hi').setAttribute('aria-pressed',l==='hi-IN');$('#l-en').setAttribute('aria-pressed',l==='en-IN')}
$('#reset').onclick=async()=>{if(!confirm('Saari entries hatakar demo data wapas laayein?'))return;try{await api('/api/demo/reset',{method:'POST'});await loadEntries();render();show('')}catch(error){show(card('Demo data nahi laa sake',esc(error.message),'err'))}};
function net(){const b=$('#banner');b.style.display=navigator.onLine?'none':'block';b.innerHTML=ic('alert',18)+' Internet nahi hai. Bolkar entry nahi chalegi — likhkar entry karein. Purani entries safe hain.'}
addEventListener('online',net);addEventListener('offline',net);net();
$('#samples').innerHTML=`<details style="margin-top:8px"><summary style="min-height:44px;display:flex;align-items:center;cursor:pointer">Sample phrases / manual entry</summary>${samples()}<p><button data-a="manualx" id="man">${ic('pen',16)} Manual entry (bina bole)</button></p></details>`;
$('#man').onclick=e=>{e.stopPropagation();window._d={id:uid(),type:'sale',name:'',item:'',amount:0};openForm(window._d,'draft')};
if(!SR)setState('Is browser mein voice nahi hai — likhkar try karein');
document.querySelectorAll('[data-ic]').forEach(e=>e.outerHTML=ic(e.dataset.ic,+e.dataset.s||20));
addEventListener('hashchange',applyRoute);async function boot(){await loadEntries();net();applyRoute()}boot();
