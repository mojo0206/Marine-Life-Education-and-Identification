const API_BASE=""; // e.g. "http://localhost:5000". Leave empty for demo mode.
const SP=[
{id:"whale-shark",n:"Whale shark",s:"Rhincodon typus",st:"EN",c:"#1f5f8b",r:["Arabian Sea","Lakshadweep"],
 hab:"Warm open ocean and coastal waters; seasonal gatherings off the Gujarat coast.",eco:"Filter feeder that eats plankton and small fish, moving nutrients across large distances.",beh:"Solitary traveller that migrates long distances and can dive deep.",thr:"Accidental netting, ship strikes and past hunting for meat and fins.",con:"Protected under Schedule I of India's Wildlife Protection Act; community programmes in Gujarat promote release from nets.",size:"Up to about 12 m"},
{id:"olive-ridley",n:"Olive ridley turtle",s:"Lepidochelys olivacea",st:"VU",c:"#6b7a3a",r:["Bay of Bengal"],
 hab:"Coastal seas and open ocean; mass nesting on beaches of Odisha.",eco:"Eats crabs, shrimp, jellyfish and algae, which helps balance food webs.",beh:"Females return to nesting beaches together in synchronised arribadas.",thr:"Fishing net entanglement, coastal lighting, beach erosion and egg collection.",con:"Seasonal fishing restrictions near nesting sites and beach patrols protect nests.",size:"Shell about 60 to 70 cm"},
{id:"dugong",n:"Dugong",s:"Dugong dugon",st:"VU",c:"#8a5a44",r:["Gulf of Mannar","Andaman & Nicobar"],
 hab:"Shallow, sheltered seagrass meadows in the Gulf of Mannar, Palk Bay and the Andaman and Nicobar Islands.",eco:"Grazes seagrass, which keeps meadows healthy; those meadows shelter fish and store carbon.",beh:"Slow, shy grazer that surfaces regularly to breathe.",thr:"Seagrass loss, entanglement in nets, boat strikes and habitat degradation.",con:"Listed under Schedule I in India; the Gulf of Mannar has a protected marine biosphere area and a dugong conservation reserve in Palk Bay.",size:"Up to about 3 m"},
{id:"clownfish",n:"Ocellaris clownfish",s:"Amphiprion ocellaris",st:"LC",c:"#d9631e",r:["Andaman & Nicobar"],
 hab:"Coral reef lagoons, living among the tentacles of host sea anemones.",eco:"Shares a partnership with its anemone: it cleans and defends the host while gaining shelter.",beh:"Lives in small groups led by a dominant female; all fish are born male.",thr:"Collection for the aquarium trade and coral reef bleaching.",con:"Reef protection and regulated collection; healthy coral and anemone cover is the key to its survival.",size:"About 8 to 11 cm"},
{id:"manta",n:"Giant manta ray",s:"Mobula birostris",st:"EN",c:"#3c4f6e",r:["Arabian Sea","Bay of Bengal"],
 hab:"Open ocean and coastal waters near productive upwelling areas.",eco:"Filters plankton with its mouth-side gill plates and moves through different ocean layers.",beh:"Glides in long routes and visits cleaning stations on reefs.",thr:"Targeted and accidental capture for gill plates and slow reproduction.",con:"Listed on international wildlife trade controls; reducing bycatch is a main priority.",size:"Wingspan up to about 7 m"},
{id:"humpback",n:"Indo-Pacific humpback dolphin",s:"Sousa chinensis",st:"VU",c:"#7b8794",r:["Arabian Sea","Bay of Bengal"],
 hab:"Shallow coastal waters, estuaries and mangrove-fringed bays.",eco:"A coastal predator of fish, so its health reflects the state of estuaries.",beh:"Lives in small groups and stays close to the shore.",thr:"Gillnets, coastal development, pollution and boat traffic.",con:"Protected under Schedule I of India's Wildlife Protection Act; safer fishing gear and clean estuaries help.",size:"Up to about 2.8 m"}];
const SN={EN:"Endangered",VU:"Vulnerable",LC:"Least concern"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const get=id=>SP.find(x=>x.id===id);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* navigation */
const TABS=[["identify","Identify"],["species","Species"],["compare","Compare"],["ask","Ask the guide"],["quiz","Quiz"]];
$("#nav").innerHTML=TABS.map(t=>`<button data-t="${t[0]}">${t[1]}</button>`).join("");
function show(t){TABS.forEach(x=>$("#"+x[0]).hidden=x[0]!==t);$$("#nav button").forEach(b=>b.toggleAttribute("aria-current",b.dataset.t===t)||b.removeAttribute("aria-current"));$$("#nav button").forEach(b=>{if(b.dataset.t===t)b.setAttribute("aria-current","page")});window.scrollTo(0,0)}
$("#nav").onclick=e=>{const b=e.target.closest("button");if(b)show(b.dataset.t)};

/* identify */
let topId=null;
async function identify(f){
 $("#prev").src=URL.createObjectURL(f);$("#idResult").hidden=false;
 let preds;
 if(API_BASE){try{const fd=new FormData();fd.append("image",f);const r=await fetch(API_BASE+"/api/identify",{method:"POST",body:fd});preds=(await r.json()).predictions}catch(e){preds=null}}
 if(!preds){let h=0;for(const ch of f.name+f.size)h=(h*31+ch.charCodeAt(0))>>>0;
  const a=[...SP].sort((x,y)=>((h^x.n.length*97)%13)-((h^y.n.length*97)%13)).slice(0,3);
  const p=[62+h%25];p.push(Math.round((100-p[0])*.65));p.push(100-p[0]-p[1]);
  preds=a.map((s,i)=>({id:s.id,p:p[i]}))}
 topId=preds[0].id;
 $("#bars").innerHTML=preds.map(x=>`<div><span>${esc(get(x.id).n)}</span><i style="width:${x.p}%"></i><b>${x.p}%</b></div>`).join("");
}
const drop=$("#drop");
$("#file").onchange=e=>e.target.files[0]&&identify(e.target.files[0]);
["dragover","dragenter"].forEach(v=>drop.addEventListener(v,e=>{e.preventDefault();drop.classList.add("over")}));
["dragleave","drop"].forEach(v=>drop.addEventListener(v,e=>{e.preventDefault();drop.classList.remove("over")}));
drop.addEventListener("drop",e=>{const f=e.dataTransfer.files[0];if(f&&f.type.startsWith("image/"))identify(f)});
$("#openTop").onclick=()=>{show("species");openProfile(topId)};
$("#askTop").onclick=()=>{show("ask");$("#aSp").value=topId;greet()};

/* species browser */
let fR=null,fS=null;
const REG=[...new Set(SP.flatMap(s=>s.r))];
function chips(el,list,cur,set){el.innerHTML=list.map(v=>`<button class="chip" aria-pressed="${cur===v}" data-v="${esc(v)}">${esc(SN[v]||v)}</button>`).join("");
 el.onclick=e=>{const b=e.target.closest("button");if(!b)return;set(cur===b.dataset.v?null:b.dataset.v);render()}}
function render(){
 $("#profile").hidden=true;$("#grid").hidden=false;
 chips($("#regions"),REG,fR,v=>fR=v);chips($("#status"),["EN","VU","LC"],fS,v=>fS=v);
 const l=SP.filter(s=>(!fR||s.r.includes(fR))&&(!fS||s.st===fS));
 $("#grid").innerHTML=l.length?l.map(s=>`<button class="card" data-id="${s.id}" style="text-align:left;font:inherit;color:inherit;cursor:pointer"><div class="sw" style="background:${s.c}">${esc(s.n[0])}</div><h3>${esc(s.n)}</h3><em>${esc(s.s)}</em><div class="row"><span class="tag ${s.st}">${SN[s.st]}</span><span class="lead">${esc(s.r.join(", "))}</span></div></button>`).join(""):"<p>No species match these filters. Clear a filter to see more.</p>";
}
$("#grid").onclick=e=>{const b=e.target.closest("[data-id]");if(b)openProfile(b.dataset.id)};
function openProfile(id){const s=get(id);$("#grid").hidden=true;const p=$("#profile");p.hidden=false;
 p.innerHTML=`<button class="btn ghost" id="back">Back to all species</button><div class="sw" style="background:${s.c};height:120px;margin-top:1rem">${esc(s.n)}</div>
 <h2>${esc(s.n)} <span class="tag ${s.st}">${SN[s.st]}</span></h2><p class="lead"><em>${esc(s.s)}</em>. ${esc(s.size)}. Found in: ${esc(s.r.join(", "))}.</p>
 <div class="prof"><div class="card"><dl><dt>Habitat</dt><dd>${esc(s.hab)}</dd><dt>Ecological role</dt><dd>${esc(s.eco)}</dd><dt>Behaviour</dt><dd>${esc(s.beh)}</dd></dl></div>
 <div class="card"><dl><dt>Threats</dt><dd>${esc(s.thr)}</dd><dt>Conservation in India</dt><dd>${esc(s.con)}</dd></dl><div class="row"><button class="btn" id="pAsk">Ask the guide about it</button></div></div></div>
 <p class="note">Status shown is a summary of the IUCN Red List category. Confirm the latest category on iucnredlist.org before citing it.</p>`;
 $("#back").onclick=render;$("#pAsk").onclick=()=>{show("ask");$("#aSp").value=id;greet()};window.scrollTo(0,0)}

/* compare */
const opts=SP.map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join("");
$("#cA").innerHTML=opts;$("#cB").innerHTML=opts;$("#cB").selectedIndex=1;
function cmp(){const a=get($("#cA").value),b=get($("#cB").value);
 const R=[["Scientific name","s"],["Status","st"],["Size","size"],["Waters","r"],["Habitat","hab"],["Ecological role","eco"],["Threats","thr"],["Conservation","con"]];
 const v=(s,k)=>k==="st"?SN[s.st]:k==="r"?s.r.join(", "):s[k];
 $("#cTable").innerHTML=`<tr><th></th><th>${esc(a.n)}</th><th>${esc(b.n)}</th></tr>`+R.map(r=>`<tr><th>${r[0]}</th><td>${esc(v(a,r[1]))}</td><td>${esc(v(b,r[1]))}</td></tr>`).join("")}
$("#cA").onchange=$("#cB").onchange=cmp;cmp();

/* ask */
$("#aSp").innerHTML=opts;
const MODES=[["edu","Explain simply"],["con","Conservation"],["exp","What to explore"]];
let mode="edu";
$("#modes").innerHTML=MODES.map(m=>`<button class="chip" data-m="${m[0]}" aria-pressed="${m[0]===mode}">${m[1]}</button>`).join(" ");
$("#modes").onclick=e=>{const b=e.target.closest("button");if(!b)return;mode=b.dataset.m;$$("#modes button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.m===mode));auto()};
function add(cls,html){const d=document.createElement("div");d.className="msg "+cls;d.innerHTML=html;$("#chat").append(d);$("#chat").scrollTop=1e9;return d}
function bot(text,src){add("b",`<p>${text}</p><details><summary>Source passage</summary>${esc(src)}</details>`)}
function greet(){$("#chat").innerHTML="";bot("Choose an answer style above, or type a question about this species.","Species guide")}
async function auto(){const s=get($("#aSp").value);
 if(mode==="edu"){add("u","Explain its ecological role simply.");bot(`The ${esc(s.n)}: ${esc(s.eco)} It lives in ${esc(s.hab.toLowerCase())}`,s.eco)}
 if(mode==="con"){add("u","What threatens it and what is being done?");bot(`Threats: ${esc(s.thr)} Protection: ${esc(s.con)}`,s.thr+" "+s.con)}
 if(mode==="exp"){add("u","Give me questions to explore.");bot(`Try these: 1) Why does the ${esc(s.n)} depend on ${esc(s.hab.split(";")[0].split(",")[0].toLowerCase())}? 2) Which of its threats could a coastal community reduce? 3) How would losing it change the ecosystem it lives in?`,s.eco+" "+s.thr)}}
async function ask(){const t=$("#q").value.trim();if(!t)return;$("#q").value="";add("u",esc(t));const s=get($("#aSp").value);
 if(API_BASE){try{const r=await fetch(API_BASE+"/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({species:s.id,mode,question:t})});const j=await r.json();return bot(esc(j.answer),j.context||"")}catch(e){}}
 const k=t.toLowerCase();const m=/where|live|habitat|found/.test(k)?["hab","Habitat"]:/threat|danger|risk|decline/.test(k)?["thr","Threats"]:/protect|conserv|save|law/.test(k)?["con","Conservation"]:/eat|food|role|feed|why/.test(k)?["eco","Ecology"]:/behav|group|migrat|social/.test(k)?["beh","Behaviour"]:/big|size|long|large/.test(k)?["size","Size"]:null;
 m?bot(esc(s[m[0]]),`${s.n}: ${m[1]}`):bot(`This guide has no passage that answers that for the ${esc(s.n)}. Ask about its habitat, food, behaviour, threats or protection.`,"No matching passage found")}
$("#send").onclick=ask;$("#q").onkeydown=e=>{if(e.key==="Enter")ask()};$("#aSp").onchange=greet;greet();

/* quiz */
const QS=SP.flatMap(s=>[{q:`Which status does the ${s.n} have in this guide?`,a:SN[s.st],o:Object.values(SN)},{q:`Which species is described as: "${s.beh}"`,a:s.n,o:null}]);
let qi=0,score=0,deck=[];
function newQuiz(){deck=[...QS].sort(()=>Math.random()-.5).slice(0,5);qi=0;score=0;q()}
function q(){const box=$("#quizBox");if(qi>=deck.length){box.innerHTML=`<h3>You scored ${score} out of ${deck.length}</h3><button class="btn" id="again">Play again</button>`;$("#again").onclick=newQuiz;return}
 const d=deck[qi];const o=d.o||[...SP].sort(()=>Math.random()-.5).filter(s=>s.n!==d.a).slice(0,3).map(s=>s.n).concat(d.a).sort(()=>Math.random()-.5);
 box.innerHTML=`<p class="lead">Question ${qi+1} of ${deck.length}</p><h3>${esc(d.q)}</h3>`+o.map(x=>`<button class="chip opt" data-a="${esc(x)}">${esc(x)}</button>`).join("");
 box.onclick=e=>{const b=e.target.closest(".opt");if(!b)return;const right=b.dataset.a===d.a;if(right)score++;$$(".opt").forEach(x=>{x.disabled=true;if(x.dataset.a===d.a)x.classList.add("ok")});if(!right)b.classList.add("bad");
  box.insertAdjacentHTML("beforeend",`<div class="row"><button class="btn" id="nx">${qi+1<deck.length?"Next question":"See score"}</button></div>`);$("#nx").onclick=()=>{qi++;q()};box.onclick=null}}
newQuiz();

render();show("identify");
