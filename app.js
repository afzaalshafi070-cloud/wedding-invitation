// Supabase config Cloudflare Pages ke app.js mein neeche fill karni hai.
const SUPABASE_URL = "PASTE_SUPABASE_PROJECT_URL_HERE";
const SUPABASE_ANON_KEY = "PASTE_SUPABASE_ANON_PUBLIC_KEY_HERE";
const WEDDING_ID = "11111111-1111-4111-8111-111111111111";
const app = document.getElementById("app");
const ready = SUPABASE_URL.startsWith("https://") && !SUPABASE_ANON_KEY.startsWith("PASTE_");
const db = ready ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const defaults = {groom_name:"دولہے کا نام",groom_father:"دولہے کے والد کا نام",bride_name:"دلہن کا نام",bride_father:"دلہن کے والد کا نام",host_family:"میزبان خاندان",invitation_title:"دعوتِ ولیمہ",intro_text:"نہایت مسرت کے ساتھ آپ کو ہماری خوشیوں میں شرکت کی دعوت دی جاتی ہے۔",closing_text:"آپ کی تشریف آوری ہمارے لیے باعثِ مسرت ہوگی۔",venue:"تقریب کا مقام یہاں درج کریں",map_url:"",contact_phone:"",cover_title:"دعوت نامہ"};
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function ornament(){return '<div class="ornament"><span>✿</span><i>❧</i><span>✿</span></div>'}
function notice(){app.innerHTML=`<main class="setup"><section class="setupbox">${ornament()}<h1>دعوت نامہ</h1><p>Website files upload ho chuki hain. Supabase connection set karna baqi hai.</p><p>README_URDU.md mein diye gaye steps follow karein. app.js mein Supabase URL aur anon key paste karne ke baad GitHub par file update karein.</p></section></main>`}
function route(){const p=location.pathname.split("/").filter(Boolean);if(p[0]==="admin")admin();else if(p[0]==="invite"&&p[1])invitation(p[1]);else app.innerHTML=`<main class="setup"><section class="setupbox"><h1>دعوت نامہ</h1><p>یہ خصوصی دعوت نامہ ہے۔ براہِ کرم موصول ہونے والا ذاتی لنک کھولیں۔</p><a class="goldbtn" href="/admin">انتظامی پینل</a></section></main>`}
async function invitation(token){
 app.innerHTML='<div class="loading">دعوت نامہ کھولا جا رہا ہے۔۔۔</div>';
 if(!db){notice();return}
 const {data,error}=await db.rpc("get_public_invitation",{p_token:token});
 if(error||!data){app.innerHTML='<main class="setup"><section class="setupbox"><h1>دعوت نامہ دستیاب نہیں</h1><p>براہِ کرم بھیجا گیا لنک دوبارہ چیک کریں۔</p></section></main>';return}
 const w={...defaults,...data.wedding},g=data.guest||{},events=data.events||[];
 const name=g.display_name||g.family_name||"آپ اور آپ کے اہلِ خانہ";
 const msg=g.personal_message||`محترم ${name}، ${w.intro_text}`;
 app.innerHTML=`<main class="shell">
 <section id="cover" class="cover"><div class="covertexture"></div><div class="coverinner">${ornament()}<p class="bism">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p><div class="rule"></div><h1>${esc(w.cover_title)}</h1><p>محبت، خلوص اور دعاؤں کے ساتھ</p><button id="open" class="openbtn">دعوت نامہ کھولیں ❧</button><small>تشریف لانے کے لیے یہاں دبائیں</small>${ornament()}</div></section>
 <div id="book" class="book hidden">
 <header class="top"><button id="music" class="music">♫ موسیقی چلائیں</button><p class="bism">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>${ornament()}</header>
 <section class="paper mainpaper"><span class="corner a">❧</span><span class="corner b">❧</span><p class="eyebrow">بصد مسرت و احترام</p><h1>${esc(w.invitation_title)}</h1><div class="rule"></div><p class="copy">${esc(msg)}</p><h2 class="guestname">${esc(name)}</h2><p class="caption">آپ اور آپ کے اہلِ خانہ</p>
 <div class="couple"><small>دولہا</small><h2>${esc(w.groom_name)}</h2><p>فرزندِ ${esc(w.groom_father)}</p><div class="heart">❦</div><small>دلہن</small><h2>${esc(w.bride_name)}</h2><p>دخترِ ${esc(w.bride_father)}</p></div><p>منجانب: ${esc(w.host_family)}</p><span class="corner c">❧</span><span class="corner d">❧</span></section>
 <section class="paper dua">${ornament()}<p class="eyebrow">دعائے خیر</p><div class="ayah">رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا</div><small>سورۃ الفرقان — آیت ۷۴</small><p>اے ہمارے رب! ہمیں ہماری بیویوں اور اولاد سے آنکھوں کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا پیشوا بنا۔</p>${ornament()}</section>
 <section class="functions"><p class="eyebrow">تقریبات کی تفصیل</p><h2>آپ کی آمد کے منتظر</h2><p>ہر تقریب کی تفصیل دیکھنے کے لیے کارڈ منتخب کریں۔</p>${events.length?events.map((e,i)=>`<article class="event"><button class="eventbtn" data-event="${i}"><span>✿</span><b>${esc(e.title)}</b><strong>＋</strong></button><div class="eventbody" id="event-${i}">${e.event_date?`<p>تاریخ: ${esc(e.event_date)}</p>`:""}${e.event_time?`<p>وقت: ${esc(e.event_time)}</p>`:""}${e.venue?`<p>مقام: ${esc(e.venue)}</p>`:""}${e.notes?`<p>${esc(e.notes)}</p>`:""}${e.map_url?`<a href="${esc(e.map_url)}" target="_blank">نقشہ دیکھیں</a>`:""}</div></article>`).join(""):'<p>تقریبات کی تفصیلات جلد شامل کی جائیں گی۔</p>'}</section>
 <section class="paper venue">${ornament()}<h2>مقامِ تقریب</h2><p>${esc(w.venue)}</p>${w.map_url?`<a class="goldbtn" href="${esc(w.map_url)}" target="_blank">نقشہ دیکھیں</a>`:""}${w.contact_phone?`<p>رابطہ: ${esc(w.contact_phone)}</p>`:""}</section>
 <footer class="closing"><p>${esc(w.closing_text)}</p><h2>آپ کی آمد ہمارے لیے اعزاز ہوگی</h2>${ornament()}<button id="print">پرنٹ / PDF</button><button id="share">واٹس ایپ پر شیئر کریں</button></footer>
 </div><audio id="audio" src="/music/music.mp3" loop></audio></main>`;
 document.getElementById("open").onclick=async()=>{document.getElementById("cover").classList.add("fadeout");setTimeout(()=>{document.getElementById("cover").remove();document.getElementById("book").classList.remove("hidden");},650);try{await document.getElementById("audio").play();document.getElementById("music").textContent="موسیقی بند کریں"}catch{}};
 document.querySelectorAll(".eventbtn").forEach(b=>b.onclick=()=>{const el=document.getElementById("event-"+b.dataset.event);el.classList.toggle("show");b.querySelector("strong").textContent=el.classList.contains("show")?"−":"＋"});
 document.getElementById("music").onclick=async()=>{const a=document.getElementById("audio"),b=document.getElementById("music");if(a.paused){try{await a.play();b.textContent="موسیقی بند کریں"}catch{}}else{a.pause();b.textContent="♫ موسیقی چلائیں"}};
 document.getElementById("print").onclick=()=>window.print();
 document.getElementById("share").onclick=()=>window.open("https://wa.me/?text="+encodeURIComponent("آپ کے لیے خصوصی دعوت نامہ: "+location.href),"_blank");
}
async function admin(){
 if(!db){notice();return}
 let {data:{session}}=await db.auth.getSession();
 if(!session){login();return}
 renderAdmin();
 async function login(){app.innerHTML=`<main class="adminpage"><section class="paper login">${ornament()}<h1>انتظامی پینل</h1><p>اپنے منتظم اکاؤنٹ سے لاگ اِن کریں۔</p><form id="loginform"><label>ای میل<input id="email" type="email" required dir="ltr"></label><label>پاس ورڈ<input id="password" type="password" required dir="ltr"></label><button class="goldbtn">لاگ اِن</button></form><p id="loginmsg"></p></section></main>`;document.getElementById("loginform").onsubmit=async e=>{e.preventDefault();const {error}=await db.auth.signInWithPassword({email:email.value,password:password.value});if(error)document.getElementById("loginmsg").textContent=error.message;else renderAdmin()}}
 async function renderAdmin(){
  app.innerHTML='<main class="adminpage"><h1>دعوت نامہ — انتظامی پینل</h1><button id="logout" class="plainbtn">لاگ آؤٹ</button><p id="msg"></p><div id="adminbody">ڈیٹا لوڈ ہو رہا ہے۔۔۔</div></main>';
  document.getElementById("logout").onclick=async()=>{await db.auth.signOut();login()};
  const [wr,er,gr]=await Promise.all([db.from("weddings").select("*").eq("id",WEDDING_ID).single(),db.from("events").select("*").eq("wedding_id",WEDDING_ID).order("sort_order"),db.from("guests").select("*").eq("wedding_id",WEDDING_ID).order("created_at",{ascending:false})]);
  if(wr.error||er.error||gr.error){document.getElementById("adminbody").textContent="Database error: "+(wr.error||er.error||gr.error).message;return}
  const w={...defaults,...wr.data},events=er.data||[],guests=gr.data||[];
  const field=(key,label)=>`<label>${label}<input name="${key}" value="${esc(w[key])}"></label>`;
  document.getElementById("adminbody").innerHTML=`
  <section class="adminpanel"><h2>شادی کی بنیادی تفصیلات</h2><form id="wform" class="grid">
  ${field("invitation_title","دعوت نامے کا عنوان")}${field("cover_title","کور کا عنوان")}
  ${field("groom_name","دولہے کا نام")}${field("groom_father","دولہے کے والد کا نام")}
  ${field("bride_name","دلہن کا نام")}${field("bride_father","دلہن کے والد کا نام")}
  ${field("host_family","میزبان خاندان")}${field("contact_phone","رابطہ نمبر")}
  ${field("venue","تقریب کا مقام")}${field("map_url","Google Maps لنک")}
  ${field("intro_text","دعوت کا پیغام")}${field("closing_text","اختتامی پیغام")}
  <button class="goldbtn">تفصیلات محفوظ کریں</button></form></section>
  <section class="adminpanel"><h2>تقریبات شامل کریں</h2><form id="eventform" class="grid">
  <label>تقریب کا نام<input name="title" required placeholder="مہندی / بارات / ولیمہ"></label><label>تاریخ<input name="event_date" placeholder="مثلاً 15 دسمبر 2026"></label><label>وقت<input name="event_time" placeholder="رات 8 بجے"></label><label>مقام<input name="venue"></label><label>نقشے کا لنک<input name="map_url"></label><label>اضافی ہدایات<input name="notes"></label><button class="goldbtn">تقریب شامل کریں</button></form>
  ${events.map(e=>`<div class="row"><b>${esc(e.title)}</b><span>${esc(e.event_date)} ${esc(e.event_time)}</span><button class="del" data-del-event="${e.id}">حذف</button></div>`).join("")}</section>
  <section class="adminpanel"><h2>مہمانوں کے ذاتی لنکس</h2><form id="guestform" class="grid"><label>مہمان / خاندان کا نام<input name="display_name" required placeholder="محمد احمد اینڈ فیملی"></label><label>خاندان کا نام (اختیاری)<input name="family_name"></label><label class="wide">ذاتی پیغام (اختیاری)<input name="personal_message"></label><button class="goldbtn">مہمان شامل کریں</button></form>
  ${guests.map(g=>`<div class="guestrow"><b>${esc(g.display_name)}</b><code dir="ltr">${location.origin}/invite/${g.token}</code><div><button data-copy="${g.token}">لنک کاپی</button><button data-wa="${g.token}" data-name="${esc(g.display_name)}">WhatsApp</button><button class="del" data-del-guest="${g.id}">حذف</button></div></div>`).join("")}</section>`;
  document.getElementById("wform").onsubmit=async e=>{e.preventDefault();const obj=Object.fromEntries(new FormData(e.target));const {error}=await db.from("weddings").update(obj).eq("id",WEDDING_ID);msg(error?error.message:"تفصیلات محفوظ ہو گئیں۔");};
  document.getElementById("eventform").onsubmit=async e=>{e.preventDefault();const obj=Object.fromEntries(new FormData(e.target));obj.wedding_id=WEDDING_ID;obj.sort_order=events.length+1;const {error}=await db.from("events").insert(obj);if(error)msg(error.message);else renderAdmin()};
  document.getElementById("guestform").onsubmit=async e=>{e.preventDefault();const obj=Object.fromEntries(new FormData(e.target));obj.wedding_id=WEDDING_ID;obj.token=crypto.randomUUID().replaceAll("-","");const {error}=await db.from("guests").insert(obj);if(error)msg(error.message);else renderAdmin()};
  document.querySelectorAll("[data-del-event]").forEach(b=>b.onclick=async()=>{if(confirm("تقریب حذف کریں؟")){await db.from("events").delete().eq("id",b.dataset.delEvent);renderAdmin()}});
  document.querySelectorAll("[data-del-guest]").forEach(b=>b.onclick=async()=>{if(confirm("مہمان حذف کریں؟")){await db.from("guests").delete().eq("id",b.dataset.delGuest);renderAdmin()}});
  document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{await navigator.clipboard.writeText(location.origin+"/invite/"+b.dataset.copy);msg("لنک کاپی ہو گیا۔")});
  document.querySelectorAll("[data-wa]").forEach(b=>b.onclick=()=>window.open("https://wa.me/?text="+encodeURIComponent("محترم "+b.dataset.name+"، آپ کے لیے خصوصی دعوت نامہ: "+location.origin+"/invite/"+b.dataset.wa),"_blank"));
 }
 function msg(t){document.getElementById("msg").textContent=t}
}
route();
