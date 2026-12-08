import{initializeApp}from"https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import{getAuth,signInAnonymously}from"https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import*as F from"https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
const CFG={apiKey:"AIzaSyBBtN78aETyrMJ0zf9zOgXSg0vcIB9dPhI",authDomain:"dk-stag-do.firebaseapp.com",projectId:"dk-stag-do",storageBucket:"dk-stag-do.firebasestorage.app",messagingSenderId:"200424091699",appId:"1:200424091699:web:361a322b4645d28a3df346"};
let db;
export const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export async function start(){
 if(CFG.apiKey==="PASTE"){document.body.insertAdjacentHTML("afterbegin",'<p class="err">Firebase config missing: paste it into core.js</p>');return false}
 const app=initializeApp(CFG);
 db=F.initializeFirestore(app,{localCache:F.persistentLocalCache()});
 await signInAnonymously(getAuth(app));return true}
export const watch=(c,cb)=>F.onSnapshot(F.collection(db,c),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))));
export const set=(p,d)=>F.setDoc(F.doc(db,p),d,{merge:true});
export const add=(c,d)=>F.addDoc(F.collection(db,c),d);
export const del=p=>F.deleteDoc(F.doc(db,p));
export const inc=(p,n)=>F.setDoc(F.doc(db,p),{tokens:F.increment(n)},{merge:true});
export const RULES=["Break the stop rule: +1 token.","Spot someone else breaking it: DK hands them one of his tokens.","Using someone's real name instead of their nickname breaks the rule.","At Tequila Mockingbird everyone does one shot per token."];
export const byOrder=a=>[...a].sort((x,y)=>x.o-y.o);
export const cur=s=>byOrder(s).filter(x=>x.arrived&&!x.done).pop();
export const nxt=s=>{const c=cur(s);return byOrder(s).find(x=>!x.arrived&&(!c||x.o>c.o))};
export const hm=t=>new Date(t).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});
export function rulesBox(stops,crew){const c=cur(stops),n=nxt(stops),rv=byOrder(stops).filter(s=>s.arrived&&s.rule);
return`<div class="card"><h2>${c?"NOW: "+esc(c.name):"NOT STARTED"}</h2>${crew?`${c?`<p>In since ${hm(c.arrived)}${c.leaveAt?` - leaving <b>${esc(c.leaveAt)}</b>`:""}</p>`:""}<p>${n?`Next: <b>${esc(n.name)}</b>${n.time?" (plan "+esc(n.time)+")":""}`:"Last stop"}</p>${n&&n.rule?`<p>Next rule: <b>${esc(n.rule)}</b></p>`:""}`:""}</div><div class="card"><h2>RULES</h2><ul>${rv.map(s=>`<li class="${c&&c.id===s.id?"now":""}"><b>${esc(s.name)}</b>: ${esc(s.rule)}</li>`).join("")||'<li class="small">Revealed at each venue.</li>'}</ul><ul>${RULES.map(r=>`<li class="small">${esc(r)}</li>`).join("")}</ul></div>`}
export function itin(stops){const c=cur(stops),n=nxt(stops);return`<div class="card"><h2>ITINERARY</h2><ul>${byOrder(stops).map(s=>{const k=c&&c.id===s.id;return`<li class="${s.done?"done":k?"now":""}">${s.arrived?"✓":n&&n.id===s.id?"▶":"○"} ${s.arrived?hm(s.arrived):esc(s.time)} <a href="https://www.google.com/maps/search/${encodeURIComponent(s.name+" St Albans")}" target="_blank" rel="noopener">${esc(s.name)}</a>${k&&s.leaveAt?" - leave "+esc(s.leaveAt):""}</li>`}).join("")}</ul></div>`}
export function board(people){return`<div class="card"><h2>TOKENS</h2><ul>${[...people].sort((a,b)=>b.tokens-a.tokens).map(p=>`<li class="row"><span class="grow">${esc(p.name)}${p.nick?" ("+esc(p.nick)+")":""}${p.dk?" 🦍":""}</span><b class="px">${p.tokens}</b></li>`).join("")}</ul></div>`}
