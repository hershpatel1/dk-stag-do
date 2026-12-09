import{initializeApp}from"https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import{getAuth,signInAnonymously}from"https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import*as F from"https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
const CFG={apiKey:"AIzaSyBBtN78aETyrMJ0zf9zOgXSg0vcIB9dPhI",authDomain:"dk-stag-do.firebaseapp.com",projectId:"dk-stag-do",storageBucket:"dk-stag-do.firebasestorage.app",messagingSenderId:"200424091699",appId:"1:200424091699:web:361a322b4645d28a3df346"};
let db;
export const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const PL={D:"#1a0f06",B:"#7a4a21",T:"#e8b98a",W:"#fff",Y:"#ffd23f",O:"#c9772b"};
const spr=m=>{let r="";m.forEach((w,y)=>[...w].forEach((k,x)=>{if(PL[k])r+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${PL[k]}"/>`}));return"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m[0].length} ${m.length}" shape-rendering="crispEdges">${r}</svg>`)};
const GOR=["...DDDDDDDD...","..DBBBBBBBBD..",".DBBBBBBBBBBD.",".DBBTTTTTTBBD.","DBBTWDTTDWTBBD","DBBTTTTTTTTBBD","DBBTTDTTDTTBBD",".DBTDDDDDDTBD.",".DBTTTTTTTTBD.","..DBBBBBBBBD..",".DBBBBTTBBBBD.","DBBBBBTTBBBBBD"];
const BAR=["..DDDDDD..",".DOOOOOOD.","DOOOOOOOOD","DYYYYYYYYD","DOOOOOOOOD","DOOODDOOOD","DYYYYYYYYD","DOOOOOOOOD",".DOOOOOOD.","..DDDDDD.."];
export const gorUri=spr(GOR);
function chrome(){const h=document.querySelector("h1");if(!h||h.closest("header"))return;h.outerHTML=`<header class="mq"><div class="roll"><img class="spr" alt="" src="${spr(BAR)}"></div><div class="girder"></div><div class="row mqrow"><img class="spr gor" alt="" src="${gorUri}"><div><h1>${h.textContent}</h1><div class="coin">${h.dataset.coin||"INSERT COIN"}</div></div></div><div class="girder"></div></header>`}
export async function start(){
 chrome();
 const bn=document.createElement("div");bn.className="err";bn.style.cssText="position:sticky;top:0;z-index:60;display:none";bn.textContent="NO SIGNAL - CHANGES SYNC WHEN YOU ARE BACK ONLINE";document.body.prepend(bn);const up=()=>{bn.style.display=navigator.onLine?"none":"block"};addEventListener("online",up);addEventListener("offline",up);up();
 if(CFG.apiKey==="PASTE"){document.body.insertAdjacentHTML("afterbegin",'<p class="err">Firebase config missing: paste it into core.js</p>');return false}
 const app=initializeApp(CFG);
 db=F.initializeFirestore(app,{localCache:F.persistentLocalCache()});
 await signInAnonymously(getAuth(app));return true}
export const watch=(c,cb)=>F.onSnapshot(F.collection(db,c),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))));
export const set=(p,d)=>F.setDoc(F.doc(db,p),d,{merge:true});
export const add=(c,d)=>F.addDoc(F.collection(db,c),d);
export const del=p=>F.deleteDoc(F.doc(db,p));
export const inc=(p,n)=>F.setDoc(F.doc(db,p),{tokens:F.increment(n)},{merge:true});
export const pad=n=>String(n).padStart(3,"0");
export const bar=(n,t)=>`<div class="bar">${Array.from({length:t},(_,i)=>`<i class="${i<n?"on":""}"></i>`).join("")}</div>`;
export const RULES=["If DK breaks a rule, he gets a token.","If anyone else breaks a rule, DK gives them one of his tokens.","At Tequila Mockingbird, every token you hold is a shot."];
export const byOrder=a=>[...a].sort((x,y)=>x.o-y.o);
export const cur=s=>byOrder(s).filter(x=>x.arrived&&!x.done).pop();
export const nxt=s=>{const c=cur(s);return byOrder(s).find(x=>!x.arrived&&(!c||x.o>c.o))};
export const hm=t=>new Date(t).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});
export function rulesBox(stops,crew){const c=cur(stops),n=nxt(stops),rv=byOrder(stops).filter(s=>s.arrived&&s.rule),ix=c?byOrder(stops).findIndex(x=>x.id===c.id)+1:0;
return`<div class="card"><h2>${c?"STAGE "+ix+": "+esc(c.name):"WAITING TO START"}</h2>${crew?`${c?`<p>In since ${hm(c.arrived)}${c.leaveAt?` - leaving <b>${esc(c.leaveAt)}</b>`:""}</p>`:""}<p>${n?`Next: <b>${esc(n.name)}</b>${n.time?" (plan "+esc(n.time)+")":""}`:"Last stop"}</p>${n&&n.rule?`<p>Next rule: <b>${esc(n.rule)}</b></p>`:""}`:""}</div><div class="card"><h2>RULES OF THE GAME</h2><ul>${RULES.map(r=>`<li>${esc(r)}</li>`).join("")}</ul></div><div class="card"><h2>VENUE RULES</h2><ul>${rv.map(s=>`<li class="${c&&c.id===s.id?"now":""}"><b>${esc(s.name)}</b>: ${esc(s.rule)}</li>`).join("")||'<li class="small">A new rule appears at each venue.</li>'}</ul></div>`}
export function itin(stops){const c=cur(stops),n=nxt(stops);return`<div class="card"><h2>ITINERARY</h2><ul>${byOrder(stops).map(s=>{const k=c&&c.id===s.id;return`<li class="${s.done?"done":k?"now":""}">${s.arrived?"✓":n&&n.id===s.id?"▶":"○"} ${s.arrived?hm(s.arrived):esc(s.time)} <a href="https://www.google.com/maps/search/${encodeURIComponent(s.name+" St Albans")}" target="_blank" rel="noopener">${esc(s.name)}</a>${k&&s.leaveAt?" - leave "+esc(s.leaveAt):""}</li>`}).join("")}</ul></div>`}
export function board(people){const o=["1ST","2ND","3RD"];return`<div class="card"><h2>SHOTS OWED</h2><ul>${[...people].sort((a,b)=>b.tokens-a.tokens).map((p,i)=>`<li class="row"><span class="rk">${o[i]||(i+1)+"TH"}</span><span class="grow">${esc(p.name)}${p.nick?" ("+esc(p.nick)+")":""}${p.dk?" [DK]":""}</span><b class="px">${pad(p.tokens)}</b></li>`).join("")}</ul></div>`}
export function dareBoard(D,full){const g=s=>D.filter(d=>s.includes(d.status)),lv=g(["started","refused"]),dn=g(["done"]).sort((a,b)=>(b.doneAt||0)-(a.doneAt||0)),rm=g(["available"]),fl=rm.filter(d=>d.fails),
li=(d,t)=>`<li><span class="small">${d.tier.toUpperCase()}${t?" - "+t:""}${d.fails?" - failed x"+d.fails:""}</span><br>${esc(d.text)}</li>`,cnt=["easy","medium","savage"].map(t=>rm.filter(d=>d.tier===t).length+" "+t).join(", ");
return`<div class="card"><h2>LIVE DARES (${lv.length})</h2><ul>${lv.map(d=>li(d,d.status==="refused"?"rejected, penalty pending":"in play")).join("")||'<li class="small">None in play.</li>'}</ul></div><div class="card"><h2>COMPLETED (${dn.length})</h2><ul>${dn.map(d=>li(d,"")).join("")||'<li class="small">None yet.</li>'}</ul></div><div class="card"><h2>INCOMPLETE (${rm.length})</h2><p class="small">${cnt}</p>${full?`<ul>${rm.map(d=>li(d,"")).join("")}</ul>`:fl.length?`<p>Failed before:</p><ul>${fl.map(d=>li(d,"")).join("")}</ul>`:""}</div>`}
