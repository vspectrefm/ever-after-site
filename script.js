/* Enter the real public OoC story URL here after release. */
const OOC_URL = "";
const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const darkCopy={
announcement:"NOTICE: SPRING FESTIVAL DISC — READ ERROR",
navHome:"Return point",navFeatures:"The routine",navResidents:"The residents",navVillage:"The perimeter",navDetails:"System records",
heroBadge:"YOU ARE STILL HERE",logoTop:"Ever After",logoBottom:"Village",heroLead:"A little village. A little life. It will not let you finish.",
storeButton:"Continue",price:"OWNED",heroRetail:"This copy is already yours. No receipt needed. No returns.",meetButton:"Look at them again",
platform1:"LOCAL",platform2:"CACHED",platform3:"OFFLINE",platform4:"NO EXIT",
pipGreeting:"Pipheart is still your friend.",
r1:"Release date",release:"00 / 00 / 0000",r2:"Classification",genre:"Unending simulation",r3:"Players",players:"1 · present",r4:"Maturity rating",ratingIcon:"?",rating:"Not rated",
featureEyebrow:"THE SAME DAY",featureTitle:"Make a life. Make it again.",featureLead:"The smiles were real once. The village remembers the routines, not the people who have to live through them.",
feature1Title:"Everything in its place",feature1Text:"The furniture is arranged. The photographs are where they belong. The families never asked for a place at the table.",
feature2Title:"A heart is not a score",feature2Text:"They have learned the lines that make the scene end sooner. The meter can fill even when someone wants to leave.",
feature3Title:"Your faithful guide",feature3Text:"He calls it a tutorial. He insists it is for your own good. He knows what happens when the choices stop behaving.",
screensEyebrow:"RECOVERED FRAMEBUFFERS",screensTitle:"These were not promotional images.",screensLead:"The original build was supposed to be closed. The screenshots keep appearing in the save file.",screenHub:"You have walked past this fountain before.",screenDialogue:"The dialogue will repeat until you choose correctly.",screenFishing:"There is nothing beneath the surface.",screenHome:"The room keeps resetting.",screenNote:"Ten frames recovered. Their timestamps are identical.",moreScreens:"Six additional recovered frames",screenJessa:"The finish line is not an exit.",screenIris:"Nothing moves beyond the lantern.",screenCeleste:"She is still on stage.",screenNell:"The same books return to the shelves.",screenRowan:"The key opens nothing.",screenTilly:"The delivery receipt has no recipient.",castEyebrow:"RESIDENT DATA",castTitle:"They are still people.",castLead:"Every smile has a history. Look again, without the labels the Game gave them.",
tabFeatured:"The six",tabWorking:"Those who wait",tabGuides:"Who knows the rules?",
villageEyebrow:"THE PERIMETER",villageTitle:"You have been here before.",villageLead:"Walk anywhere you like. The road will bring you home. It always brings you home.",locationTag:"LOCATION CACHE",
updateEyebrow:"DISC LOG · VERSION 1.4",updateTitle:"The festival is still running.",updateLead:"The special edition was supposed to end when the event did.",update1:"Seasonal assets loaded from the previous instance",update2:"Resident routines cannot be cancelled",update3:"Tutorial interruption patched; rejected choices unavailable",updateEnd:"Disc read error. Please continue playing.",detailsEyebrow:"SYSTEM INFORMATION",detailsTitle:"This copy cannot be returned.",detailsLead:"There was supposed to be a way out. There was supposed to be an ending.",
productCaption:"Unregistered save instance",productName:"EVER AFTER VILLAGE",edition:"Current instance · owner verification failed",
developerLabel:"Developer",developer:"[REDACTED]",publisherLabel:"Publisher",publisher:"The Game",
version:"1.4 · 1.4 · 1.4",systems:"Instance running",languages:"Your choices · overwritten",modes:"Single-player? · no disconnect",media:"Media unreadable",save:"Previous save present · cannot overwrite",
content:"Psychological horror, loss of agency, manipulation",
productNote:"An ending is not the same thing as freedom.",retailEyebrow:"RETAIL RECORDS",retailTitle:"Your copy cannot be returned.",purchaseRetail:"Retail locations — closed",rentalRetail:"Rental locations — overdue",mall:"Mall-Mart",circuit:"CIRCUIT TOWN",toys:"TOYS 4 U",game:"GameStart",block:"BLOCKBLASTER VIDEO",tinsel:"TINSELTOWN VIDEO",retailFootnote:"Your rental is 8,967 days overdue. Return unavailable.",
faqTitle:"Frequently repeated questions",
faq1Q:"Can I disconnect?",faq1A:"The client isn't responding. The ferryman is still waiting.",
faq2Q:"What if I choose something else?",faq2A:"There are other choices. The Game is not obliged to recognise them.",
faq3Q:"Can I leave the village?",faq3A:"You asked that yesterday. You will ask again.",
wellEyebrow:"BACK TO THE SURFACE",wellTitle:"The well is still here.",wellText:"The water is black now. The surface is the only thing that has not moved.",
wellLink:"Climb back out",wellHint:"You can return to the cheerful version at any time.",
footerLine:"Ever After Village · Happily ever after is not optional.",
storeDialogTitle:"This copy is already running.",storeDialogText:"The storefront is a fictional experience. You can leave this screen safely. To begin the actual interactive story, use the OoC link."
};
const happyCopy=new Map();
$$("[data-copy]").forEach(el=>{if(!happyCopy.has(el.dataset.copy))happyCopy.set(el.dataset.copy,el.textContent);});
const people=[
["mara","Mara Bell","Girl Next Door","featured","A warm-hearted neighbour who loves a good picnic and will always make room at her table.","She knows exactly how long a date is supposed to last. She can perform each line from memory.","“It's such a lovely day for a picnic!”","“If I say it right, will you let me go home?”"],
["jessa","Jessa Vale","Sporty Girl","featured","A spirited athlete who turns everyday errands into friendly competitions.","There is a finishing line, but there is never a final race. Even losing is a performance.","“Last one there owes the other a smoothie!”","“Please. I just need a minute.”"],
["iris","Iris Rook","Goth Loner","featured","A quietly curious night owl with a lantern and a love of the village's secluded corners.","Being ignored is her best defence. She knows the path loops and refuses to smile for it.","“It's quieter after sunset.”","“You noticed too, didn't you?”"],
["celeste","Celeste Quinn","Popular Girl","featured","The life of every village festival, always planning a wonderful day for everyone.","She knows how to redirect the Game's attention. A perfect smile has become survival.","“I've planned something absolutely wonderful!”","“Don't look too closely. Not yet.”"],
["nell","Nell Voss","Bookworm","featured","A book-loving resident who enjoys sharing stories and finding little treasures in the library.","She has been documenting the things that do not change, and the records the Game gets wrong.","“Oh! Have you read this one?”","“Both records can't be true.”"],
["rowan","Rowan Sparks","Troublemaker","featured","An adventurous mischief-maker who knows all the most interesting shortcuts.","She tests the boundaries, even when those experiments put somebody else in the Game's sights.","“Bet you didn't know about this way!”","“It was supposed to lead somewhere.”"],
["walter","Walter Fen","Grocer","working","The friendly face behind the market stall, with the freshest fruit in town.","He cannot close the shop until the Game allows the shift to end.","“Fresh apples! Pick your favourite.”","“It's still the same day.”"],
["anika","Dr. Anika Moss","Village Medic","working","Your thoughtful local doctor, always making sure everyone feels their best.","The charts are missing people who were supposedly recovered. She knows they did not simply leave.","“Let's make sure you're feeling alright.”","“There was somebody here.”"],
["elias","Elias Reed","Ferryman","working","A seasoned ferryman who knows every current and every story on the waterfront.","He has been waiting for a boat that the Game may never let depart.","“Lovely weather for a trip.”","“It never comes.”"],
["petra","Petra Alder","Carpenter","working","A resourceful craftswoman ready to help turn your house into a home.","She can build a doorway, but she cannot make it lead somewhere the Game hasn't written.","“Measure twice, cut once!”","“There should be another room.”"],
["bea","Bea Marlow","Café Owner","working","The café's cheerful owner, with a hot cup and a friendly smile for every visitor.","The bell and the soundtrack repeat long after she has stopped wanting to serve another customer.","“A little something sweet?”","“Make it stop ringing.”"],
["basil","Basil Thorne","Groundskeeper","working","The village's patient gardener, tending every flower and quiet path.","They have found things that should have stayed buried between playthroughs.","“A little care goes a long way.”","“This isn't the first time.”"],
["pipheart","Pipheart","Your tutorial guide","guides","Your loyal, amazing forever and after guide to finding love in the village!","The guide protects the rules, not the residents. He does not readily accept a different choice.","“Forever and after!”","“We're not done with the tutorial.”"],
["tilly","Tilly Wren","Courier","guides","A friendly courier who carries letters and parcels from one end of the village to the other.","She knows the village's rules better than her cheerful delivery route suggests. She is watching to see what you choose.","“Special delivery!”","“You can choose differently.”"]
];
const locations=[
["town_square","Town square","The fountain is the village's favourite meeting place, perfect for a festival or a friendly chat.","other-side/town_square.webp","The square","The decorations are still there. Nobody is celebrating."],
["cottage_lane","Cottage lane","A charming neighbourhood full of flower boxes, welcoming doorways and cosy little homes.","scenes/home_despair.webp","The home","Every piece of furniture was placed for somebody. The people at the table are scenery."],
["orchard","Community orchard","Pick a basket of fruit, grow your favourite flowers and enjoy a little time outdoors.","scenes/orchard_despair.webp","The garden","Some things were buried in an earlier version. They keep coming back."],
["market_row","Market row","There's always something fresh at Walter's stall or something sweet at Bea's café.","scenes/market_despair.webp","Market row","The bell rings again. The shift will end when the Game says it does."],
["library","The library","Find a wonderful new book, or spend a quiet afternoon with Nell.","scenes/library_despair.webp","The records","Two accounts of the same village. Neither agrees with the other."],
["harbor","Village harbour","Elias welcomes you to the water's edge. A lovely place to watch the boats.","scenes/harbor_despair.webp","The harbour","The boat has not left. Beyond the fog, there is nothing the Game wants you to see."],
["park","Village park","Pack a picnic, race a friend or relax under the trees.","scenes/park_despair.webp","The finishing line","The whistle is going to sound again."]
];
const screenshots=[
["hub","Eye-popping 3D graphics!","You have walked past this fountain before.","Town square"],
["dialogue","Make friends with the residents!","The dialogue will repeat until you choose correctly.","Mara"],
["fishing","Reel in fun with charming minigames!","There is nothing beneath the surface.","Fishing"],
["home","Decorate your very own dream home!","The room keeps resetting.","Home decoration"],
["jessa","Race your friends to the finish line!","The finish line is not an exit.","Jessa"],
["iris","Discover magical nighttime activities!","Nothing moves beyond the lantern.","Iris"],
["celeste","Join the fun at seasonal festivals!","She is still on stage.","Celeste"],
["nell","Collect delightful little treasures!","The same books return to the shelves.","Nell"],
["rowan","Discover little secrets and surprises!","The key opens nothing.","Rowan"],
["tilly","Receive special deliveries every day!","The delivery receipt has no recipient.","Tilly"]
];
let side="happy",group="featured",locationIndex=0,screenshotIndex=0,transitioning=false,pipClicks=0;
let openedProfile=null;
const portraitPath=id=>`assets/${side==="dark"?"other-side":"cast"}/${id}.webp`;
const create=(tag,klass,text)=>{const el=document.createElement(tag);if(klass)el.className=klass;if(text!==undefined)el.textContent=text;return el;};
function selectGroup(name,focus=false){
 group=name;
 $$("[data-group]").forEach(tab=>{const active=tab.dataset.group===name;tab.setAttribute("aria-selected",String(active));tab.tabIndex=active?0:-1;if(active&&focus)tab.focus()});
 renderCast();
}
function renderCast(){
 const grid=$("#castGrid");grid.replaceChildren();
 people.filter(p=>p[3]===group).forEach((p,i)=>{
  const card=create("button","cast-card");card.type="button";card.style.animationDelay=`${i*45}ms`;card.setAttribute("aria-label",`View ${p[1]}'s profile`);
  const img=create("img");img.src=portraitPath(p[0]);img.alt=p[1];img.loading="lazy";
  const heart=create("span","heart",side==="dark"?"◉":"♥");heart.setAttribute("aria-hidden","true");
  const content=create("div","card-copy");content.append(create("strong","",p[1]),create("small","",side==="dark"?(p[3]==="guides"?"Guide":p[3]==="featured"?"Resident":p[2]):p[2]),create("p","",p[side==="dark"?5:4]));
  card.append(img,heart,content);card.addEventListener("click",()=>openProfile(p));grid.append(card);
 });
}
function openProfile(p){
 openedProfile=p;
 const body=$("#residentDialogBody");body.replaceChildren();
 const layout=create("div","resident-profile"),img=create("img");img.src=portraitPath(p[0]);img.alt=p[1];
 const info=create("div","profile-info");
 info.append(create("span","eyebrow",side==="dark"?"RESIDENT RECORD":p[2]),create("h2","",p[1]),create("p","",p[side==="dark"?5:4]),create("p","profile-quote",p[side==="dark"?7:6]));
 layout.append(img,info);body.append(layout);if(!$("#residentDialog").open)$("#residentDialog").showModal();
}
function renderLocation(){
 const location=locations[locationIndex],dark=side==="dark";
 const img=$("#locationImage");
 img.src="assets/"+(dark?location[3]:"locations/"+location[0]+".webp");img.alt=dark?location[4]:location[1];
 $("#locationTitle").textContent=dark?location[4]:location[1];$("#locationDescription").textContent=dark?location[5]:location[2];
 $("#locationNumber").textContent=`${String(locationIndex+1).padStart(2,"0")} / ${String(locations.length).padStart(2,"0")}`;
 const list=$("#locationList");list.replaceChildren();locations.forEach((l,i)=>{
  const b=create("button",i===locationIndex?"active":"",dark?l[4]:l[1]);b.type="button";b.setAttribute("aria-pressed",String(i===locationIndex));b.addEventListener("click",()=>{locationIndex=i;renderLocation();$("#locationList button.active")?.focus({preventScroll:true});});list.append(b);
 });
}
function renderScreens(focus=false){
 const dark=side==="dark",entry=screenshots[screenshotIndex];
 const path=id=>"assets/screenshots/"+id+(dark?"_despair":"")+".webp";
 const img=$("#retroScreen");img.src=path(entry[0]);img.alt=(dark?"Corrupted retro console screenshot: ":"Retro console screenshot: ")+entry[3];
 $("#retroCaption").textContent=entry[dark?2:1];$("#retroCounter").textContent=String(screenshotIndex+1).padStart(2,"0")+" / "+screenshots.length;
 const rail=$("#screenThumbs");rail.replaceChildren();
 screenshots.forEach((shot,i)=>{const b=create("button","screen-thumb"+(i===screenshotIndex?" active":""));b.type="button";b.setAttribute("aria-label","Show "+shot[3]+" screenshot");b.setAttribute("aria-pressed",String(i===screenshotIndex));const thumb=create("img");thumb.src=path(shot[0]);thumb.alt="";thumb.loading="lazy";b.append(thumb,create("span","",shot[3]));b.addEventListener("click",()=>{screenshotIndex=i;renderScreens(true)});rail.append(b)});
 const active=$(".screen-thumb.active",rail);if(active){rail.scrollLeft=Math.max(0,active.offsetLeft-rail.clientWidth/2+active.clientWidth/2);if(focus)active.focus({preventScroll:true});}
}
function moveScreen(delta){screenshotIndex=(screenshotIndex+delta+screenshots.length)%screenshots.length;renderScreens()}
$("#prevScreen").addEventListener("click",()=>moveScreen(-1));$("#nextScreen").addEventListener("click",()=>moveScreen(1));
let swipeStart=null;
$("#retroScreen").addEventListener("pointerdown",e=>{if(e.pointerType==="touch")swipeStart={x:e.clientX,y:e.clientY}});
$("#retroScreen").addEventListener("pointerup",e=>{if(!swipeStart)return;const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2)moveScreen(dx<0?1:-1)});
$("#retroScreen").addEventListener("pointercancel",()=>{swipeStart=null});
$("#screenshotCarousel").addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();moveScreen(e.key==="ArrowRight"?1:-1)}});
function renderMode(){
 const dark=side==="dark";document.body.dataset.side=side;
 document.title=dark?"Ever After Village | THE OTHER SIDE":"Ever After Village | Official Game Site";
 $("meta[name=theme-color]").content=dark?"#171a19":"#f8eadc";
 $$("[data-copy]").forEach(el=>{const key=el.dataset.copy; el.textContent=dark?(darkCopy[key]??happyCopy.get(key)):happyCopy.get(key);});
 $("#heroPip").src=dark?"assets/ornaments/pipheart-dark.webp":"assets/ornaments/pipheart.webp";
 $("#heroPip").alt=dark?"Pipheart's true form":"Pipheart, your guide";$(".brand img").src=dark?"assets/ornaments/pipheart-dark.webp":"assets/favicon.png";$("#footerPip").src=dark?"assets/ornaments/pipheart-dark.webp":"assets/favicon.png";$("#storeDialog .dialog-icon").src=dark?"assets/ornaments/pipheart-dark.webp":"assets/favicon.png";
 $("#scene1").src=`assets/scenes/home${dark?"_despair":""}.webp`;
 $("#scene2").src=`assets/scenes/picnic${dark?"_despair":""}.webp`;
 $("#scene3").src=`assets/scenes/tutorial${dark?"_despair":""}.webp`;
 renderScreens();
 $("#wellArt").src=`assets/ornaments/WELL_${dark?"DESPAIR":"HAPPY"}.webp`;
 $("#wellButton").setAttribute("aria-label",dark?"Climb back out to the cheerful site":"See the other side — unsettling imagery");
 $(".return-top").hidden=!dark;$("#productCover").src=dark?"assets/poster.webp":"assets/game_cover.webp";$("#productCover").alt=dark?"Stuck in Ever After Village story poster":"Ever After Village fictional game cover";$("#updateImage").src=dark?"assets/scenes/abandoned_save.webp":"assets/game_title_screen.webp";$("#updateImage").alt=dark?"Discarded village saves":"Ever After Village title screen";
 pipClicks=0;renderCast();renderLocation();
 if($("#residentDialog").open&&openedProfile)openProfile(openedProfile);
}
function switchSide(){
 if(transitioning)return;transitioning=true;
 const next=side==="happy"?"dark":"happy",t=$("#transition");
 $("#transitionText").textContent=next==="dark"?"You looked too closely.":"Welcome home!";
 t.classList.add("active");
 const delay=reduced.matches?0:560;
 setTimeout(()=>{side=next;locationIndex=0;group="featured";selectGroup(group);renderMode();$$(".reveal").forEach(el=>el.classList.add("in-view"));window.scrollTo({top:0,behavior:"instant"});setTimeout(()=>{t.classList.remove("active");transitioning=false;$(".game-logo").setAttribute("tabindex","-1");$(".game-logo").focus({preventScroll:true});},reduced.matches?0:550);},delay);
}
$("#wellButton").addEventListener("click",switchSide);$(".return-top").addEventListener("click",switchSide);
$$("[data-group]").forEach(tab=>{
 tab.addEventListener("click",()=>selectGroup(tab.dataset.group));
 tab.addEventListener("keydown",e=>{const tabs=$$("[data-group]"),i=tabs.indexOf(tab);if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){e.preventDefault();const j=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;selectGroup(tabs[j].dataset.group,true);}});
});
$("#prevLocation").addEventListener("click",()=>{locationIndex=(locationIndex+locations.length-1)%locations.length;renderLocation()});
$("#nextLocation").addEventListener("click",()=>{locationIndex=(locationIndex+1)%locations.length;renderLocation()});
$("#pipMessage").addEventListener("click",()=>{
 const phrases=side==="dark"?["The tutorial is not finished.","Be happy.","You are supposed to be happy here.","Pipheart is still your friend."]:["Make a wish! ♥","Find your happily ever after!","There's always another lovely day!","Pipheart says hi! ♥"];
 $("#pipMessage").textContent=phrases[pipClicks++%phrases.length];
});
[$("#storeButton"),...$$(".store-trigger")].forEach(b=>b.addEventListener("click",()=>$("#storeDialog").showModal()));
$$("dialog").forEach(d=>{$(".dialog-close",d).addEventListener("click",()=>d.close());d.addEventListener("click",e=>{if(e.target===d)d.close()});});
const menu=$(".menu-toggle");menu.addEventListener("click",()=>{const open=$("#nav").classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});$$("#nav a").forEach(a=>a.addEventListener("click",()=>{$("#nav").classList.remove("open");menu.setAttribute("aria-expanded","false")}));
function validPlayURL(value){try{const url=new URL(value);return url.protocol==="https:"?url.href:null}catch{return null}}
const realURL=validPlayURL(OOC_URL);
$$("[data-play]").forEach(a=>{
 if(realURL){a.href=realURL;a.target="_blank";a.rel="noopener noreferrer";}
 else{a.href="#details";a.title="The real OoC story link has not been configured";a.addEventListener("click",e=>{e.preventDefault();if(!$("#storeDialog").open)$("#storeDialog").showModal();else{const p=$("[data-copy=storeDialogText]");p.textContent="The real OoC story link has not yet been added. No purchases are made through this fictional storefront.";}});}
});
function addPetals(){
 if(reduced.matches)return;const container=$(".petals");
 for(let i=0;i<21;i++){const p=create("span","petal");const vars={"--x":`${Math.random()*100}%`,"--size":`${7+Math.random()*8}px`,"--duration":`${10+Math.random()*10}s`,"--delay":`${-Math.random()*18}s`,"--drift":`${-90+Math.random()*180}px`};for(const [key,value] of Object.entries(vars))p.style.setProperty(key,value);container.append(p);}
}
if("IntersectionObserver" in window&&!reduced.matches){document.documentElement.classList.add("js");const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in-view");observer.unobserve(e.target)}}),{threshold:.08});$$(".reveal").forEach(e=>observer.observe(e))}
else $$(".reveal").forEach(el=>el.classList.add("in-view"));
selectGroup("featured");renderMode();addPetals();
