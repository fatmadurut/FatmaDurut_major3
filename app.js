/* To add a page: add an entry to PAGES, put its content in src/pages/<id>.html, run build.py. */
var SITE={en:"Two Quantitative Variables",tr:"İki Nicel Değişken"};
var PAGES=[
 {id:"home",en:"Home",tr:"Ana sayfa"},
 {id:"lessons",en:"Lessons",tr:"Dersler",de:"Lesson plan, worksheet, answer key and teacher notes for each lesson.",dt:"Her dersin planı, çalışma kâğıdı, ödevi, öğretmen notları ve olası öğrenci çalışmaları."},
 {id:"lesson1",n:1,en:"Lesson 1",tr:"Ders 1",de:"Our Own Data",dt:"Kendi Verilerimiz"},
 {id:"lesson2",n:2,en:"Lesson 2",tr:"Ders 2",de:"Counting in Quadrants",dt:"Dört Bölgede Sayma"},
 {id:"lesson3",n:3,en:"Lesson 3",tr:"Ders 3",de:"Provinces and Outliers",dt:"İller ve Aykırı Değerler"},
 {id:"lesson4",n:4,en:"Lesson 4",tr:"Ders 4",de:"Chocolate and Nobel Prizes",dt:"Çikolata ve Nobel Ödülleri"},
 {id:"lesson5",n:5,en:"Lesson 5",tr:"Ders 5",de:"Penguins: Look Inside the Groups",dt:"Penguenler: Gruplara Bak"},
 {id:"lesson6",n:6,en:"Lesson 6",tr:"Ders 6",de:"Poster Session",dt:"Poster Oturumu"},
 {id:"homeworks",sh:"Homeworks",st:"Ödevler",en:"Homeworks",tr:"Ödevler",de:"Five homeworks done at home: measure yourself, then the poster project (question, data, analysis, poster), with possible student work.",dt:"Evde yapılan poster projesi, dört parça: soru, veri, analiz, poster."},
 {id:"lab",sh:"Lab",st:"Laboratuvar",en:"Statistics Lab",tr:"Arıcılık Laboratuvarı",de:"One interactive tool for Lessons 1 to 5: class data, years, provinces, chocolate and Nobel prizes, guessing r and penguins.",dt:"Etkileşimli araç, onu kullanan derslere göre üç bölüm: yıllar, iller ve r sayısı."},
 {id:"ai-statement",sh:"AI Use",st:"YZ Beyanı",en:"AI Use Statement",tr:"Yapay Zekâ Kullanım Beyanı",de:"How AI was used for this unit.",dt:"Yapay zekânın nasıl kullanıldığı ve her çıktının nasıl kontrol edildiği."},
 {id:"bookend",sh:"Bookend",st:"Bookend",en:"Philosophy Bookend",tr:"Felsefe Bookend'i",de:"How my thinking about AI changed.",dt:"Ünitenin arkasındaki düşünce."}
];
var TAG={draft:{en:"Draft",tr:"Taslak"},ready:{en:"Ready",tr:"Hazır"},soon:{en:"Coming",tr:"Yakında"}};
var UI={print:{en:"Print / Save as PDF",tr:"Yazdır / PDF kaydet"},menu:{en:"Menu",tr:"Menü"},lang:{en:"Language",tr:"Dil"},skip:{en:"Skip to content",tr:"İçeriğe geç"},
 foot:{en:"SCED 470 Capstone · Fatma Durut · Fall 2026. MAT.11.1, Maarif grade 11.",tr:"SCED 470 Capstone · Fatma Durut · Güz 2026. MAT.11.1, Maarif 11. sınıf."}};
var SUM={
 lesson1:"Öğrenciler evde boy, kulaç, el boyu ve doğum ayını ölçüp gizli kodlarıyla sınıf formuna girer; derste önce nokta grafiğiyle başlar, serpme diyagramına neden gerek olduğunu görür; sınıfın verisiyle güçlü, zayıf ve ilişkisiz serpme diyagramlarını karşılaştırır. Sayfada ders planı, ev görevi, çalışma kâğıdı ve öğretmen notları var.",
 lesson2:"Arıcılık verisiyle (kovan ve bal, 1995–2025) ortalama çizgileri, dört bölge ve bölgelere göre sayım oranı (BSO). Yıl aralığı değişince sonuç değişir; negatif ilişki; durum ve veri kartı; arı sorusunu 8 ölçütle değerlendirme; başkasının iddiasını sorgulama. Ödev yok.",
 lesson3:"Aynı veride 81 il (2024): noktaları çıkarıp BSO ve r’nin değişimi, küçük il grubu (7 il, bir il eklenince r 0,86’dan 0,20’ye), TEPGE raporunu 7 adımlı veri planıyla tersten okuma ve poster sorusunun ilk taslağı. Bölgeler uzantı.",
 lesson4:"Çikolata ve Nobel ödülleri (23 ülke): çeyrek sayımı, r, İsveç’i çıkarınca r artıp BSO’nun düşmesi, dört hikâye (neden, ters neden, üçüncü değişken, rastlantı), iki iddia kontrolü, örneklem ve rastgelelik. İlişki nedensellik değildir.",
 lesson5:"Palmer penguenleri: veriyi hazırlama (eksik değerler), yüzgeç ve kütle (güçlü ilişki), gaga uzunluğu ve derinliği (genel r negatif, türlerin içinde pozitif: karışım), bulgu kartı, araç kartı. Isınma: r tahmin oyunu (uydurma veri).",
 lesson6:"Poster oturumu: iki turlu galeri turu, akran geri bildirim kartı, beş iddiayı birlikte kontrol, rubrikle öz değerlendirme. Yeni konu öğretilmez.",
 homeworks:"Evde yapılan poster projesi: soru ve rubrik, veri toplama planı, Lab’da analiz ve yorum, poster şablonu. Ödev tarihi yok, sadece sıra.",
 lab:"Etkileşimli araç (Ders 1: sınıf, Ders 2: yıllar, Ders 3: iller, Ders 4: çikolata ve Nobel, Ders 5: r tahmini ve penguenler). Ortalama çizgileri, bölge sayıları, BSO ve r anında güncellenir."};
function T(en,tr){return en}
function byId(i){return PAGES.filter(function(p){return p.id===i})[0]}
function tag(s){return '<span class="tag '+s+'">'+T(TAG[s].en,TAG[s].tr)+'</span>'}
function card(p){var n=p.n?'<span class="cn">'+p.n+'</span>':'';
 return '<a class="card'+(p.s==="soon"?' soonc':'')+'" href="#'+p.id+'">'+n+'<b>'+T(p.n?p.de:p.en,p.n?p.dt:p.tr)+'</b>'+(p.de&&!p.n?'<span class="cd">'+T(p.de,p.dt)+'</span>':'')+(p.s?tag(p.s):'')+'</a>'}

 var TABS={plan:"Lesson plan",worksheet:"Worksheet","answer-key":"Answer key","teacher-notes":"Teacher notes",check:"To check",overview:"Order",hw1:"HW1 Measure yourself",hw2:"HW2 Question",hw3:"HW3 Data",hw4:"HW4 Analysis",hw5:"HW5 Poster",rubric:"Rubric",examples:"Model examples",samples:"More student work"};
 function buildTabs(sec,id){var hs=[].slice.call(sec.querySelectorAll(":scope > h2[id]"));if(!hs.length)return;
  var sn=sec.querySelector(".subnav"),bar='<div class="ltabs" role="tablist" aria-label="'+T("Sections","Bölümler").replace(/<[^>]+>/g,"")+'">';
  hs.forEach(function(h){var key=h.id.replace(id+"-",""),pn=document.createElement("div");pn.className="lpanel";pn.setAttribute("data-sec",key);pn.hidden=true;
   h.parentNode.insertBefore(pn,h);var n=h;while(n&&(n===h||!(n.tagName==="H2"&&n.id))&&!(n.classList&&n.classList.contains("lessonnav"))){var nx=n.nextSibling;pn.appendChild(n);n=nx}
   var tl=[TABS[key]||key];
   pn.insertAdjacentHTML("afterbegin",'<p class="pdfhead">SCED 470 · '+SITE.en+' · '+byId(id).en+': '+byId(id).de+'</p>');
   if(false)pn.insertAdjacentHTML("afterbegin",'<p class="dl"><a class="pdfbtn" href="pdf/'+id+'-'+key+'.pdf" download>'+T("Download PDF","PDF indir")+'</a></p>');
   bar+='<a href="#'+id+'/'+key+'" role="tab" data-sec="'+key+'">'+T(tl[0],tl[1])+'</a>'});
  bar+='</div>';if(sn)sn.outerHTML=bar;else sec.querySelector(".lpanel").insertAdjacentHTML("beforebegin",bar)}
(function(){
 var lessons=PAGES.filter(function(p){return p.n});
 /* sidebar */
 var nav='<ul><li><a href="#home">'+T("Home","Ana sayfa")+'</a></li><li class="grp"><a href="#lessons">'+T("Lessons","Dersler")+'</a><ul>'+
  lessons.map(function(p){return '<li><a href="#'+p.id+'" class="'+(p.s==="soon"?'soon':'')+'"><span class="num">'+p.n+'</span><span>'+T(p.de,p.dt)+'</span><span class="dot '+p.s+'"></span></a></li>'}).join("")+'</ul></li>'+
  ["homeworks","lab","ai-statement","bookend"].map(function(i){var p=byId(i);return '<li><a href="#'+i+'" class="'+(p.s==="soon"?'soon':'')+'" title="'+p.en+'">'+T(p.sh,p.st)+'</a></li>'}).join("")+'</ul>';
 var side='<a class="brand" href="#home"><small>SCED 470 · MAT.11.1</small><b>'+T(SITE.en,SITE.tr)+'</b></a>'+
  '<div class="navwrap" id="sidenav"><nav aria-label="Pages">'+nav+'</nav></div>'+
  '<button type="button" class="menubtn" aria-expanded="false" aria-controls="sidenav">'+T(UI.menu.en,UI.menu.tr)+'</button>';
 document.getElementById("side").innerHTML=side;
 document.getElementById("skip").innerHTML=T(UI.skip.en,UI.skip.tr);
 document.getElementById("foot").innerHTML=T(UI.foot.en,UI.foot.tr);
 /* generated lists */
 var lc=document.getElementById("lessoncards");if(lc)lc.innerHTML=lessons.map(card).join("");
 var hc=document.getElementById("homecards");if(hc)hc.innerHTML=["lessons","homeworks","lab","ai-statement","bookend"].map(function(i){return card(byId(i))}).join("");
 /* page bars, notes, prev/next */
 document.querySelectorAll(".page").forEach(function(sec){var id=sec.dataset.page,p=byId(id);
  var ey=sec.querySelector(".eyebrow"),showTag=p&&p.s&&!(ey&&/draft/i.test(ey.textContent));
  var bar='<div class="pagebar"><span>'+(showTag?tag(p.s):'')+'</span></div>';
  var note='';
  sec.insertAdjacentHTML("afterbegin",bar+note);
  if((/^lesson\d$/.test(id)||id==="homeworks"))buildTabs(sec,id);
  if(p&&p.n){var i=lessons.indexOf(p),pr=lessons[i-1],nx=lessons[i+1];
   sec.insertAdjacentHTML("beforeend",'<div class="lessonnav">'+(pr?'<a href="#'+pr.id+'">← '+T(pr.en,pr.tr)+'</a>':'<span></span>')+(nx?'<a href="#'+nx.id+'">'+T(nx.en,nx.tr)+' →</a>':'<span></span>')+'</div>')}
  if(id!=="home"&&!sec.hasAttribute("lang"))sec.setAttribute("lang","en")});
 document.addEventListener("click",function(e){var b=e.target.closest(".printbtn");if(b)window.print();var k=e.target.closest("#skip");if(k){e.preventDefault();document.getElementById("main").focus()}});
 /* mobile menu */
 var mb=document.querySelector(".menubtn"),sd=document.getElementById("side");
 mb.addEventListener("click",function(){var o=sd.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
 /* hash routing: #lesson1, or #lesson1/worksheet to scroll to a section */
 var cur="home",prev=null;
 function title(){var p=byId(cur);document.title=(p?(p.n?p.en+": "+p.de:p.en):"")+" · "+SITE.en}
 function route(first){
  var h=decodeURIComponent(location.hash.replace(/^#\/?/,"")),parts=h.split("/"),id=parts[0]||"home";
  if(!byId(id))id="home";cur=id;
  document.querySelectorAll(".page").forEach(function(s){s.hidden=s.dataset.page!==id});
  document.querySelectorAll(".navwrap a").forEach(function(a){if(a.getAttribute("href")==="#"+id)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  document.querySelector(".navwrap .grp").classList.toggle("on",id==="lessons"||/^lesson\d/.test(id));sd.classList.remove("open");mb.setAttribute("aria-expanded","false");title();
  var pg=document.querySelector('[data-page="'+id+'"]'),tb=pg.querySelector(".ltabs");
  if(tb){var key=parts[1],ok=pg.querySelector('.lpanel[data-sec="'+key+'"]');if(!ok){key="plan";if(!pg.querySelector('.lpanel[data-sec="plan"]'))key=pg.querySelector(".lpanel").getAttribute("data-sec")}
   pg.querySelectorAll(".lpanel").forEach(function(p){p.hidden=p.getAttribute("data-sec")!==key});
   tb.querySelectorAll("a").forEach(function(a){var on=a.getAttribute("data-sec")===key;a.setAttribute("aria-selected",on);if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
   if(parts[1]&&!first&&prev===id){tb.scrollIntoView()}else{window.scrollTo(0,0)}}
  else window.scrollTo(0,0);
  if(!first&&prev!==id){var h1=pg.querySelector("h1");if(h1){h1.setAttribute("tabindex","-1");h1.focus({preventScroll:true})}}
  prev=id}
 window.addEventListener("hashchange",function(){route(false)});route(true);
})();
