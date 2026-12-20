"use strict";
const C=window.SunbirdCore;
let lang=localStorage.getItem("sunbird-lang")||"en";
let tab="guide";
const T={
 tagline:{en:"Offline bilingual guide to the sunbirds (মৌটুসি) of Bangladesh — 7 species, ID helper, places, sighting log, quiz. No network needed.",bn:"বাংলাদেশের মৌটুসির অফলাইন দ্বিভাষিক গাইড — ৭ প্রজাতি, শনাক্তকরণ সাহায্য, জায়গা, দেখার খাতা, কুইজ। নেটওয়ার্ক লাগবে না।"},
 foot:{en:"Facts checked 2026-12-20 against The Daily Star, Avibase checklists, IOU list and IUCN statuses via species lists. Bangla names are the commonly used / literal names. Sizes are typical. Sighting log stays in your browser (localStorage) — notes, not proof.",bn:"তথ্য ২০২৬-১২-২০ তারিখে দ্য ডেইলি স্টার, অ্যাভিবেস তালিকা, IOU তালিকা ও প্রজাতি তালিকার IUCN অবস্থা থেকে যাচাই করা। বাংলা নাম প্রচলিত/আক্ষরিক। আকার সাধারণ মান। দেখার খাতা আপনার ব্রাউজারেই থাকে — নোট, প্রমাণ নয়।"},
 tabs:{guide:{en:"Guide",bn:"গাইড"},species:{en:"Species",bn:"প্রজাতি"},compare:{en:"Compare",bn:"তুলনা"},places:{en:"Places",bn:"জায়গা"},identify:{en:"ID Helper",bn:"শনাক্তকরণ"},log:{en:"Sighting Log",bn:"দেখার খাতা"},quiz:{en:"Quiz",bn:"কুইজ"}},
 search:{en:"Search species…",bn:"প্রজাতি খুঁজুন…"},all:{en:"All groups",bn:"সব দল"},
 common:{en:"Common",bn:"সাধারণ"},scarce:{en:"Harder to find",bn:"খুঁজে পাওয়া কঠিন"},hill:{en:"Hill species",bn:"পাহাড়ি প্রজাতি"},
 male:{en:"Male",bn:"পুরুষ"},female:{en:"Female",bn:"স্ত্রী"},habitat:{en:"Where",bn:"কোথায়"},typical:{en:"typical size",bn:"সাধারণ আকার"},
 none:{en:"Nothing matches. Try another search.",bn:"কিছু মিলল না। অন্য শব্দে খুঁজুন।"},
 source:{en:"Source",bn:"উৎস"},
 garden:{en:"Garden",bn:"বাগান"},forest:{en:"Forest",bn:"বন"},
 likely:{en:"Most likely",bn:"সবচেয়ে সম্ভাব্য"},pickClues:{en:"Tick what you saw:",bn:"যা দেখেছেন টিক দিন:"},
 species:{en:"Species",bn:"প্রজাতি"},place:{en:"Place",bn:"জায়গা"},date:{en:"Date",bn:"তারিখ"},count:{en:"How many (1–200)",bn:"কয়টি (১–২০০)"},
 save:{en:"Save sighting",bn:"সংরক্ষণ করুন"},saved:{en:"Saved ✓",bn:"সংরক্ষিত ✓"},
 bad:{en:"Please fix: ",bn:"ঠিক করুন: "},emptyLog:{en:"No sightings yet. Add your first above.",bn:"এখনো কোনো দেখা নেই। উপরে প্রথমটি যোগ করুন।"},
 del:{en:"Delete",bn:"মুছুন"},submitQuiz:{en:"See score",bn:"ফল দেখুন"},
 score:{en:"Your score",bn:"আপনার ফল"},best:{en:"Best score",bn:"সেরা ফল"},
 placeSearch:{en:"Search places…",bn:"জায়গা খুঁজুন…"},allKinds:{en:"All kinds",bn:"সব ধরন"},
 lookFor:{en:"Look for",bn:"খুঁজুন"}};
const t=k=>T[k][lang];
const num=n=>lang==="bn"?C.toBnDigits(n):String(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=s=>document.querySelector(s);
function badge(g){return `<span class="badge ${g}">${t(g)}</span>`;}
function renderChrome(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("#tagline").textContent=t("tagline");$("#foot").textContent=t("foot");
 $("#langBtn").textContent=lang==="en"?"বাংলা":"English";
 $("#tabs").innerHTML=Object.keys(T.tabs).map(k=>`<button type="button" data-tab="${k}" aria-current="${tab===k?"page":"false"}">${T.tabs[k][lang]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
}
function viewGuide(){
 return C.FACTS.map(f=>`<div class="card"><p>${esc(f[lang])}</p><p class="sci">${t("source")}: ${esc(f.src)}</p></div>`).join("");
}
function speciesCard(s){
 return `<div class="card"><h3>${esc(lang==="bn"?s.bn:s.en)}${badge(s.group)}</h3>
 <p class="sci">${esc(s.sci)} · IUCN ${s.iucn} · ~${num(s.sizeCm)} cm ${t("typical")}</p>
 <p><strong>${t("male")}:</strong> ${esc(s.male[lang])}</p>
 <p><strong>${t("female")}:</strong> ${esc(s.female[lang])}</p>
 <p><strong>${t("habitat")}:</strong> ${esc(s.habitat[lang])}</p>
 <p>${esc(s.note[lang])}</p></div>`;
}
function viewSpecies(){
 return `<div class="card"><div class="row"><div><label for="q">${t("search")}</label><input id="q" type="search"></div>
 <div><label for="g">${t("all")}</label><select id="g"><option value="all">${t("all")}</option>
 <option value="common">${t("common")}</option><option value="scarce">${t("scarce")}</option><option value="hill">${t("hill")}</option></select></div></div></div><div id="list"></div>`;
}
function bindSpecies(){
 const draw=()=>{const r=C.searchSpecies($("#q").value,$("#g").value);
  $("#list").innerHTML=r.length?r.map(speciesCard).join(""):`<div class="card">${t("none")}</div>`;};
 $("#q").oninput=draw;$("#g").onchange=draw;draw();
}
function viewCompare(){
 const rows=C.SPECIES.map(s=>`<tr><td><strong>${esc(lang==="bn"?s.bn:s.en)}</strong><br><span class="sci">${esc(s.sci)}</span></td>
 <td>${t(s.group)}</td><td>~${num(s.sizeCm)} cm</td><td>${esc(s.male[lang])}</td><td>IUCN ${s.iucn}</td></tr>`).join("");
 return `<table><thead><tr><th>${t("species")}</th><th>${t("all")}</th><th>${t("typical")}</th><th>${t("male")}</th><th>IUCN</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function viewPlaces(){
 return `<div class="card"><div class="row"><div><label for="pq">${t("placeSearch")}</label><input id="pq" type="search"></div>
 <div><label for="pk">${t("allKinds")}</label><select id="pk"><option value="all">${t("allKinds")}</option>
 <option value="garden">${t("garden")}</option><option value="forest">${t("forest")}</option><option value="hill">${t("hill")}</option></select></div></div></div><div id="plist"></div>`;
}
function bindPlaces(){
 const draw=()=>{const r=C.searchPlaces($("#pq").value,$("#pk").value);
  $("#plist").innerHTML=r.length?r.map(p=>`<div class="card"><h3>${esc(p[lang])}</h3><p>${t("lookFor")}: ${p.sp.map(id=>esc(C.optLabel(id,lang))).join(", ")}</p></div>`).join(""):`<div class="card">${t("none")}</div>`;};
 $("#pq").oninput=draw;$("#pk").onchange=draw;draw();
}
function viewIdentify(){
 return `<div class="card"><p><strong>${t("pickClues")}</strong></p>
 ${C.CLUES.map(c=>`<label class="clue"><input type="checkbox" value="${c.id}"><span>${esc(c[lang])}</span></label>`).join("")}
 <div id="idResult"></div></div>`;
}
function bindIdentify(){
 const draw=()=>{const ids=[...document.querySelectorAll(".clue input:checked")].map(i=>i.value);
  const r=C.identify(ids);
  $("#idResult").innerHTML=r.length?`<p class="ok">${t("likely")}:</p>`+r.map(x=>speciesCard(C.speciesById(x.id))).join(""):"";};
 document.querySelectorAll(".clue input").forEach(i=>i.onchange=draw);
}
function loadLog(){try{return JSON.parse(localStorage.getItem("sunbird-log")||"[]");}catch(e){return[];}}
function viewLog(){
 const opts=C.SPECIES.map(s=>`<option value="${s.id}">${esc(lang==="bn"?s.bn:s.en)}</option>`).join("");
 const items=loadLog();
 return `<div class="card"><label for="ls">${t("species")}</label><select id="ls">${opts}</select>
 <label for="lp">${t("place")}</label><input id="lp" type="text">
 <div class="row"><div><label for="ld">${t("date")}</label><input id="ld" type="date"></div>
 <div><label for="lc">${t("count")}</label><input id="lc" type="number" min="1" max="200" value="1"></div></div>
 <button class="act" id="lSave" type="button">${t("save")}</button><p id="lMsg"></p></div>
 <div id="lList">${items.length?items.map((x,i)=>`<div class="card"><strong>${esc(C.optLabel(x.species,lang))}</strong> × ${num(x.count)} — ${esc(x.place)} · ${esc(lang==="bn"?C.toBnDigits(x.date):x.date)} <button class="ghost" data-del="${i}" type="button">${t("del")}</button></div>`).join(""):`<div class="card">${t("emptyLog")}</div>`}</div>`;
}
function bindLog(){
 $("#lSave").onclick=()=>{
  const v={species:$("#ls").value,place:$("#lp").value,date:$("#ld").value,count:Number($("#lc").value)};
  const today=new Date().toISOString().slice(0,10);
  const errs=C.validateSighting(v,today);
  if(errs.length){$("#lMsg").className="err";$("#lMsg").textContent=t("bad")+errs.join(", ");return;}
  const items=loadLog();items.unshift(v);localStorage.setItem("sunbird-log",JSON.stringify(items));
  render();const m=$("#lMsg");if(m){m.className="ok";m.textContent=t("saved");}
 };
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
  const items=loadLog();items.splice(Number(b.dataset.del),1);
  localStorage.setItem("sunbird-log",JSON.stringify(items));render();});
}
function viewQuiz(){
 const best=Number(localStorage.getItem("sunbird-best")||0);
 return `<div class="card"><p>${t("best")}: ${num(best)}/${num(C.QUIZ.length)}</p>
 ${C.QUIZ.map((q,i)=>`<fieldset class="card"><legend><strong>${num(i+1)}. ${esc(q.q[lang])}</strong></legend>
 ${q.opts.map(o=>`<label class="clue"><input type="radio" name="q${i}" value="${o}"><span>${esc(C.optLabel(o,lang))}</span></label>`).join("")}</fieldset>`).join("")}
 <button class="act" id="qGo" type="button">${t("submitQuiz")}</button><p id="qMsg"></p></div>`;
}
function bindQuiz(){
 $("#qGo").onclick=()=>{
  const ans=C.QUIZ.map((q,i)=>{const el=document.querySelector(`input[name="q${i}"]:checked`);return el?el.value:null;});
  const s=C.quizScore(ans);
  const best=Math.max(s,Number(localStorage.getItem("sunbird-best")||0));
  localStorage.setItem("sunbird-best",String(best));
  $("#qMsg").className="ok";$("#qMsg").textContent=`${t("score")}: ${num(s)}/${num(C.QUIZ.length)} · ${t("best")}: ${num(best)}/${num(C.QUIZ.length)}`;
 };
}
const VIEWS={guide:[viewGuide,null],species:[viewSpecies,bindSpecies],compare:[viewCompare,null],
 places:[viewPlaces,bindPlaces],identify:[viewIdentify,bindIdentify],log:[viewLog,bindLog],quiz:[viewQuiz,bindQuiz]};
function render(){renderChrome();const[v,b]=VIEWS[tab];$("#app").innerHTML=v();if(b)b();}
$("#langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("sunbird-lang",lang);render();};
render();
