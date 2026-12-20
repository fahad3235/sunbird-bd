"use strict";
/* Sunbird BD core: data + pure logic. Works in browser and Node. */
const SPECIES=[
{id:"purple",en:"Purple Sunbird",bn:"বেগুনি মৌটুসি",sci:"Cinnyris asiaticus",group:"common",sizeCm:10,
 male:{en:"Glossy purple-black, flashes metallic blue/green in sun; yellow-orange side tufts in breeding season.",bn:"চকচকে বেগুনি-কালো, রোদে ধাতব নীল/সবুজ ঝলক; প্রজনন মৌসুমে পাশে হলুদ-কমলা গুচ্ছ।"},
 female:{en:"Olive above, pale yellow below, faint eyebrow.",bn:"উপরে জলপাই, নিচে ফ্যাকাশে হলুদ, হালকা ভ্রু।"},
 habitat:{en:"Gardens, city parks, village homesteads — anywhere with flowers.",bn:"বাগান, শহরের পার্ক, গ্রামের বাড়ি — ফুল থাকলেই।"},
 note:{en:"One of Bangladesh's most common sunbirds; often in the middle of the city.",bn:"বাংলাদেশের সবচেয়ে সাধারণ মৌটুসিদের একটি; শহরের মাঝখানেও দেখা যায়।"},iucn:"LC"},
{id:"purple-rumped",en:"Purple-rumped Sunbird",bn:"বেগুনি-কোমর মৌটুসি",sci:"Leptocoma zeylonica",group:"common",sizeCm:10,
 male:{en:"Metallic green crown, maroon-brown back, purple rump, yellow belly.",bn:"ধাতব সবুজ মাথা, খয়েরি পিঠ, বেগুনি কোমর, হলুদ পেট।"},
 female:{en:"Olive-brown above, yellow below, whitish throat.",bn:"উপরে জলপাই-বাদামি, নিচে হলুদ, সাদাটে গলা।"},
 habitat:{en:"Gardens, groves and light woodland across the country.",bn:"সারাদেশের বাগান, বাগিচা ও হালকা বন।"},
 note:{en:"Named for the purple rump, best seen when it flies away.",bn:"উড়ে যাওয়ার সময় বেগুনি কোমর দেখেই চেনা যায়।"},iucn:"LC"},
{id:"crimson",en:"Crimson Sunbird",bn:"লাল মৌটুসি",sci:"Aethopyga siparaja",group:"common",sizeCm:11,
 male:{en:"Crimson head and breast, metallic green crown, long pointed tail.",bn:"লাল মাথা ও বুক, ধাতব সবুজ মুকুট, লম্বা সূচালো লেজ।"},
 female:{en:"Olive-green above, pale yellow below.",bn:"উপরে জলপাই-সবুজ, নিচে ফ্যাকাশে হলুদ।"},
 habitat:{en:"Protected forests such as Satchari, Lawachara, Kalenga and the Sundarbans fringe.",bn:"সাতছড়ি, লাউয়াছড়া, কালেঙ্গা ও সুন্দরবনের ধারের সংরক্ষিত বন।"},
 note:{en:"Common in forest, scarce in open city gardens.",bn:"বনে সাধারণ, খোলা শহুরে বাগানে কম।"},iucn:"LC"},
{id:"ruby-cheeked",en:"Ruby-cheeked Sunbird",bn:"লালগাল মৌটুসি",sci:"Chalcoparia singalensis",group:"scarce",sizeCm:11,
 male:{en:"Metallic green head, ruby-red cheek patch, orange throat, yellow belly.",bn:"ধাতব সবুজ মাথা, লাল গাল, কমলা গলা, হলুদ পেট।"},
 female:{en:"Olive above, yellow below, no ruby cheek.",bn:"উপরে জলপাই, নিচে হলুদ, লাল গাল নেই।"},
 habitat:{en:"Evergreen and mixed forest, mainly in the north-east and south-east hills.",bn:"চিরসবুজ ও মিশ্র বন, মূলত উত্তর-পূর্ব ও দক্ষিণ-পূর্ব পাহাড়ে।"},
 note:{en:"One of the harder sunbirds to find in Bangladesh.",bn:"বাংলাদেশে খুঁজে পাওয়া কঠিন মৌটুসিদের একটি।"},iucn:"LC"},
{id:"purple-throated",en:"Purple-throated Sunbird",bn:"বেগুনি-গলা মৌটুসি",sci:"Leptocoma sperata",group:"scarce",sizeCm:10,
 male:{en:"Metallic green crown, purple throat, maroon breast band, yellow belly.",bn:"ধাতব সবুজ মুকুট, বেগুনি গলা, খয়েরি বুকের ব্যান্ড, হলুদ পেট।"},
 female:{en:"Olive above, yellow below, faint pale eyebrow.",bn:"উপরে জলপাই, নিচে হলুদ, হালকা সাদাটে ভ্রু।"},
 habitat:{en:"Forest edge and flowering trees, recorded in the Sylhet region.",bn:"বনের ধার ও ফুলের গাছ, সিলেট অঞ্চলে নথিভুক্ত।"},
 note:{en:"Also called Van Hasselt's sunbird in older lists.",bn:"পুরনো তালিকায় ভ্যান হ্যাসেল্টের মৌটুসি নামেও আছে।"},iucn:"LC"},
{id:"black-throated",en:"Black-throated Sunbird",bn:"কালোগলা মৌটুসি",sci:"Aethopyga saturata",group:"hill",sizeCm:10,
 male:{en:"Metallic green-purple head, black throat and breast, crimson back.",bn:"ধাতব সবুজ-বেগুনি মাথা, কালো গলা ও বুক, লাল পিঠ।"},
 female:{en:"Olive above, yellowish below.",bn:"উপরে জলপাই, নিচে হলদেটে।"},
 habitat:{en:"Hill forest; appears on the Sylhet regional checklist.",bn:"পাহাড়ি বন; সিলেট আঞ্চলিক তালিকায় আছে।"},
 note:{en:"A hill species — not expected in the Dhaka plain.",bn:"পাহাড়ি প্রজাতি — ঢাকার সমতলে আশা করা যায় না।"},iucn:"LC"},
{id:"mrs-goulds",en:"Mrs Gould's Sunbird",bn:"মিসেস গোল্ডের মৌটুসি",sci:"Aethopyga gouldiae",group:"hill",sizeCm:10,
 male:{en:"Metallic blue-purple crown, crimson back, yellow breast and rump.",bn:"ধাতব নীল-বেগুনি মুকুট, লাল পিঠ, হলুদ বুক ও কোমর।"},
 female:{en:"Olive-green above, yellow below.",bn:"উপরে জলপাই-সবুজ, নিচে হলুদ।"},
 habitat:{en:"Hill forest; appears on the Sylhet regional checklist.",bn:"পাহাড়ি বন; সিলেট আঞ্চলিক তালিকায় আছে।"},
 note:{en:"Named after Elizabeth Gould; a scarce hill bird here.",bn:"এলিজাবেথ গোল্ডের নামে; এখানে দুর্লভ পাহাড়ি পাখি।"},iucn:"LC"}];
const FACTS=[
{en:"Bangladesh has five regular sunbird varieties; purple, purple-rumped and crimson are the most common, purple-throated and ruby-cheeked are harder to find (The Daily Star).",bn:"বাংলাদেশে নিয়মিত পাঁচ ধরনের মৌটুসি আছে; বেগুনি, বেগুনি-কোমর ও লাল সবচেয়ে সাধারণ, বেগুনি-গলা ও লালগাল খুঁজে পাওয়া কঠিন (দ্য ডেইলি স্টার)।",src:"Daily Star"},
{en:"Two more hill species, black-throated and Mrs Gould's, appear on the Sylhet regional checklist (Avibase) — this app lists all seven and labels the groups.",bn:"আরও দুটি পাহাড়ি প্রজাতি, কালোগলা ও মিসেস গোল্ডের, সিলেট আঞ্চলিক তালিকায় আছে (অ্যাভিবেস) — এই অ্যাপে সাতটিই দল অনুযায়ী চিহ্নিত।",src:"Avibase"},
{en:"Sunbirds are family Nectariniidae. The IOU recognises 146 sunbird species in 16 genera worldwide.",bn:"মৌটুসি Nectariniidae পরিবারের। IOU বিশ্বজুড়ে ১৬ গণে ১৪৬ প্রজাতি স্বীকৃতি দেয়।",src:"IOU / Wikipedia list"},
{en:"The purple sunbird is under 10 cm long, with a down-curved bill and brush-tipped tubular tongue for nectar.",bn:"বেগুনি মৌটুসি ১০ সেমি-র কম লম্বা; নিচের দিকে বাঁকা ঠোঁট ও নলাকার জিহ্বা দিয়ে মধু খায়।",src:"Wikipedia"},
{en:"It feeds mainly on nectar and insects, especially insects when feeding young.",bn:"প্রধানত ফুলের মধু ও পোকা খায়; ছানাদের খাওয়াতে পোকা বিশেষ জরুরি।",src:"Wikipedia"},
{en:"It can hover like a hummingbird but usually perches at the base of flowers.",bn:"হামিংবার্ডের মতো ভেসে থাকতে পারে, তবে সাধারণত ফুলের গোড়ায় বসে খায়।",src:"Wikipedia"},
{en:"Flower-visiting makes sunbirds pollinators of many garden and forest plants.",bn:"ফুলে ফুলে ঘোরায় মৌটুসি অনেক বাগান ও বনের গাছের পরাগায়ন ঘটায়।",src:"General"},
{en:"All seven species listed here are IUCN Least Concern globally — common does not mean unprotected; never trap or trade wild birds.",bn:"এখানকার সাত প্রজাতিই বৈশ্বিকভাবে IUCN Least Concern — সাধারণ মানেই অরক্ষিত নয়; বন্য পাখি ধরবেন না, বেচাকেনা করবেন না।",src:"IUCN via species lists"}];
const PLACES=[
{en:"National Botanical Garden, Mirpur (Dhaka)",bn:"জাতীয় উদ্ভিদ উদ্যান, মিরপুর (ঢাকা)",kind:"garden",sp:["purple","purple-rumped"]},
{en:"Village homesteads with sajna and flowering trees",bn:"সজনা ও ফুলের গাছসহ গ্রামের বাড়ি",kind:"garden",sp:["purple","purple-rumped"]},
{en:"Satchari National Park",bn:"সাতছড়ি জাতীয় উদ্যান",kind:"forest",sp:["crimson","ruby-cheeked","purple"]},
{en:"Lawachara National Park",bn:"লাউয়াছড়া জাতীয় উদ্যান",kind:"forest",sp:["crimson","ruby-cheeked"]},
{en:"Kalenga Wildlife Sanctuary",bn:"কালেঙ্গা বন্যপ্রাণী অভয়ারণ্য",kind:"forest",sp:["crimson","ruby-cheeked"]},
{en:"Sundarbans fringe",bn:"সুন্দরবনের ধার",kind:"forest",sp:["crimson","purple"]},
{en:"Madhupur National Park",bn:"মধুপুর জাতীয় উদ্যান",kind:"forest",sp:["purple-rumped","purple","crimson"]},
{en:"Sylhet hill forests",bn:"সিলেটের পাহাড়ি বন",kind:"hill",sp:["black-throated","mrs-goulds","purple-throated","ruby-cheeked"]}];
const CLUES=[
{id:"glossy-purple",en:"Male looks glossy purple-black all over",bn:"পুরুষ পাখি পুরোটাই চকচকে বেগুনি-কালো",sp:["purple"]},
{id:"purple-rump",en:"Purple patch on the rump as it flies off",bn:"উড়ে যাওয়ার সময় কোমরে বেগুনি দাগ",sp:["purple-rumped"]},
{id:"crimson-longtail",en:"Crimson head/breast with a long pointed tail",bn:"লাল মাথা/বুক ও লম্বা সূচালো লেজ",sp:["crimson"]},
{id:"ruby-cheek",en:"Ruby-red cheek patch, orange throat",bn:"লাল গাল, কমলা গলা",sp:["ruby-cheeked"]},
{id:"purple-throat",en:"Purple throat with a maroon breast band",bn:"বেগুনি গলা ও খয়েরি বুকের ব্যান্ড",sp:["purple-throated"]},
{id:"black-throat",en:"Black throat and breast, crimson back, in hills",bn:"কালো গলা ও বুক, লাল পিঠ, পাহাড়ে",sp:["black-throated"]},
{id:"yellow-breast-crimson-back",en:"Yellow breast and rump, crimson back, in hills",bn:"হলুদ বুক ও কোমর, লাল পিঠ, পাহাড়ে",sp:["mrs-goulds"]},
{id:"city-garden",en:"Seen in a city garden or balcony flowers",bn:"শহরের বাগান বা বারান্দার ফুলে দেখা",sp:["purple","purple-rumped"]}];
const QUIZ=[
{q:{en:"Which sunbird is glossy purple-black as a breeding male?",bn:"প্রজননকালে কোন পুরুষ মৌটুসি চকচকে বেগুনি-কালো?"},opts:["purple","crimson","ruby-cheeked"],a:"purple"},
{q:{en:"How many regular sunbird varieties does Bangladesh have (Daily Star)?",bn:"বাংলাদেশে নিয়মিত কয় ধরনের মৌটুসি আছে (ডেইলি স্টার)?"},opts:["three","five","twelve"],a:"five"},
{q:{en:"Sunbirds belong to which family?",bn:"মৌটুসি কোন পরিবারের?"},opts:["Nectariniidae","Corvidae","Accipitridae"],a:"Nectariniidae"},
{q:{en:"What do sunbirds mainly eat?",bn:"মৌটুসি প্রধানত কী খায়?"},opts:["nectar-insects","seeds-only","fish"],a:"nectar-insects"},
{q:{en:"Which species has a ruby-red cheek?",bn:"কোন প্রজাতির গাল লাল?"},opts:["ruby-cheeked","purple","crimson"],a:"ruby-cheeked"},
{q:{en:"The purple sunbird is about how long?",bn:"বেগুনি মৌটুসি প্রায় কত লম্বা?"},opts:["under-10cm","30cm","60cm"],a:"under-10cm"},
{q:{en:"Where are crimson sunbirds most often reported?",bn:"লাল মৌটুসি সবচেয়ে বেশি কোথায় দেখা যায়?"},opts:["protected-forest","city-rooftop","sea-beach"],a:"protected-forest"},
{q:{en:"Global IUCN status of the seven species here?",bn:"এখানকার সাত প্রজাতির বৈশ্বিক IUCN অবস্থা?"},opts:["least-concern","endangered","extinct"],a:"least-concern"}];
const OPT_LABEL={"three":{en:"Three",bn:"তিন"},"five":{en:"Five",bn:"পাঁচ"},"twelve":{en:"Twelve",bn:"বারো"},
"nectar-insects":{en:"Nectar and insects",bn:"মধু ও পোকা"},"seeds-only":{en:"Seeds only",bn:"শুধু বীজ"},"fish":{en:"Fish",bn:"মাছ"},
"under-10cm":{en:"Under 10 cm",bn:"১০ সেমি-র কম"},"30cm":{en:"30 cm",bn:"৩০ সেমি"},"60cm":{en:"60 cm",bn:"৬০ সেমি"},
"protected-forest":{en:"Protected forest",bn:"সংরক্ষিত বন"},"city-rooftop":{en:"City rooftops",bn:"শহরের ছাদ"},"sea-beach":{en:"Sea beaches",bn:"সমুদ্র সৈকত"},
"least-concern":{en:"Least Concern",bn:"Least Concern"},"endangered":{en:"Endangered",bn:"বিপন্ন"},"extinct":{en:"Extinct",bn:"বিলুপ্ত"}};
function speciesById(id){return SPECIES.find(s=>s.id===id)||null;}
function optLabel(id,lang){const s=speciesById(id);if(s)return lang==="bn"?s.bn:s.en;const o=OPT_LABEL[id];return o?(lang==="bn"?o.bn:o.en):id;}
function searchSpecies(q,group){q=(q||"").trim().toLowerCase();return SPECIES.filter(s=>(!group||group==="all"||s.group===group)&&(!q||s.en.toLowerCase().includes(q)||s.bn.includes(q)||s.sci.toLowerCase().includes(q)));}
function searchPlaces(q,kind){q=(q||"").trim().toLowerCase();return PLACES.filter(p=>(!kind||kind==="all"||p.kind===kind)&&(!q||p.en.toLowerCase().includes(q)||p.bn.includes(q)));}
function identify(clueIds){const score={};(clueIds||[]).forEach(id=>{const c=CLUES.find(x=>x.id===id);if(c)c.sp.forEach(s=>score[s]=(score[s]||0)+1);});
 return Object.entries(score).map(([id,n])=>({id,score:n})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));}
function validateSighting(v,today){const errs=[];if(!v||!speciesById(v.species))errs.push("species");
 if(!v||!v.place||!String(v.place).trim())errs.push("place");
 const d=v&&v.date?String(v.date):"";if(!/^\d{4}-\d{2}-\d{2}$/.test(d))errs.push("date");
 else if(today&&d>today)errs.push("future-date");
 const c=Number(v&&v.count);if(!Number.isInteger(c)||c<1||c>200)errs.push("count");return errs;}
function quizScore(answers){let n=0;QUIZ.forEach((q,i)=>{if(answers&&answers[i]===q.a)n++;});return n;}
function toBnDigits(s){return String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
const api={SPECIES,FACTS,PLACES,CLUES,QUIZ,speciesById,optLabel,searchSpecies,searchPlaces,identify,validateSighting,quizScore,toBnDigits};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.SunbirdCore=api;
