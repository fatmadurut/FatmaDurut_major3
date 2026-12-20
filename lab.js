
var YEARS={"1993": [3685447, 59207], "1994": [3786588, 54908], "1995": [3916038, 68620], "1996": [3964718, 62950], "1997": [4002302, 63319], "1998": [4199351, 67490], "1999": [4321696, 67259], "2000": [4267123, 61091], "2001": [4115353, 60190], "2002": [4160892, 74554], "2003": [4288853, 69540], "2004": [4399725, 73929], "2005": [4590013, 82336], "2006": [4851683, 83842], "2007": [4825596, 73935], "2008": [4888961, 81364], "2009": [5339224, 82003], "2010": [5602669, 81115], "2011": [6011332, 94245], "2012": [6348009, 89162], "2013": [6641348, 94694], "2014": [7082732, 103525], "2015": [7748287, 108128], "2016": [7900364, 105727], "2017": [7991072, 114471], "2018": [8108424, 107920], "2019": [8128360, 109330], "2020": [8179085, 104077], "2021": [8733394, 96344], "2022": [8984676, 118297], "2023": [9224881, 114886], "2024": [8961975, 95492], "2025": [8817155, 97253]};
var PROV=[{"n": "Adana", "g": "Mediterranean", "h": 487085, "t": 11582}, {"n": "Adıyaman", "g": "Southeastern Anatolia", "h": 88420, "t": 392}, {"n": "Afyonkarahisar", "g": "Aegean", "h": 43629, "t": 310}, {"n": "Aksaray", "g": "Central Anatolia", "h": 15304, "t": 75}, {"n": "Amasya", "g": "Black Sea", "h": 33034, "t": 448}, {"n": "Ankara", "g": "Central Anatolia", "h": 104433, "t": 624}, {"n": "Antalya", "g": "Mediterranean", "h": 242450, "t": 2024}, {"n": "Ardahan", "g": "Eastern Anatolia", "h": 36063, "t": 156}, {"n": "Artvin", "g": "Black Sea", "h": 112927, "t": 701}, {"n": "Aydın", "g": "Aegean", "h": 268533, "t": 2998}, {"n": "Ağrı", "g": "Eastern Anatolia", "h": 26944, "t": 281}, {"n": "Balıkesir", "g": "Marmara", "h": 199437, "t": 2253}, {"n": "Bartın", "g": "Black Sea", "h": 38736, "t": 348}, {"n": "Batman", "g": "Southeastern Anatolia", "h": 68322, "t": 293}, {"n": "Bayburt", "g": "Black Sea", "h": 62213, "t": 252}, {"n": "Bilecik", "g": "Marmara", "h": 20360, "t": 138}, {"n": "Bingöl", "g": "Eastern Anatolia", "h": 178917, "t": 1445}, {"n": "Bitlis", "g": "Eastern Anatolia", "h": 281200, "t": 2225}, {"n": "Bolu", "g": "Black Sea", "h": 23959, "t": 127}, {"n": "Burdur", "g": "Mediterranean", "h": 36373, "t": 185}, {"n": "Bursa", "g": "Marmara", "h": 90656, "t": 1009}, {"n": "Denizli", "g": "Aegean", "h": 106871, "t": 984}, {"n": "Diyarbakır", "g": "Southeastern Anatolia", "h": 193664, "t": 2459}, {"n": "Düzce", "g": "Black Sea", "h": 53561, "t": 466}, {"n": "Edirne", "g": "Marmara", "h": 72161, "t": 603}, {"n": "Elazığ", "g": "Eastern Anatolia", "h": 93816, "t": 604}, {"n": "Erzincan", "g": "Eastern Anatolia", "h": 106983, "t": 1127}, {"n": "Erzurum", "g": "Eastern Anatolia", "h": 136074, "t": 964}, {"n": "Eskişehir", "g": "Central Anatolia", "h": 25029, "t": 133}, {"n": "Gaziantep", "g": "Southeastern Anatolia", "h": 34044, "t": 154}, {"n": "Giresun", "g": "Black Sea", "h": 117152, "t": 994}, {"n": "Gümüşhane", "g": "Black Sea", "h": 40901, "t": 470}, {"n": "Hakkâri", "g": "Eastern Anatolia", "h": 155644, "t": 1048}, {"n": "Hatay", "g": "Mediterranean", "h": 127054, "t": 1137}, {"n": "Isparta", "g": "Mediterranean", "h": 36924, "t": 256}, {"n": "Iğdır", "g": "Eastern Anatolia", "h": 17747, "t": 134}, {"n": "Kahramanmaraş", "g": "Mediterranean", "h": 112679, "t": 686}, {"n": "Karabük", "g": "Black Sea", "h": 15885, "t": 96}, {"n": "Karaman", "g": "Central Anatolia", "h": 59484, "t": 288}, {"n": "Kars", "g": "Eastern Anatolia", "h": 116035, "t": 1741}, {"n": "Kastamonu", "g": "Black Sea", "h": 77508, "t": 307}, {"n": "Kayseri", "g": "Central Anatolia", "h": 64372, "t": 458}, {"n": "Kilis", "g": "Southeastern Anatolia", "h": 4133, "t": 13}, {"n": "Kocaeli", "g": "Marmara", "h": 74564, "t": 909}, {"n": "Konya", "g": "Central Anatolia", "h": 129021, "t": 884}, {"n": "Kütahya", "g": "Aegean", "h": 26278, "t": 216}, {"n": "Kırklareli", "g": "Marmara", "h": 54414, "t": 431}, {"n": "Kırıkkale", "g": "Central Anatolia", "h": 12229, "t": 61}, {"n": "Kırşehir", "g": "Central Anatolia", "h": 12045, "t": 86}, {"n": "Malatya", "g": "Eastern Anatolia", "h": 121614, "t": 736}, {"n": "Manisa", "g": "Aegean", "h": 92923, "t": 627}, {"n": "Mardin", "g": "Southeastern Anatolia", "h": 61028, "t": 812}, {"n": "Mersin", "g": "Mediterranean", "h": 311631, "t": 1926}, {"n": "Muğla", "g": "Aegean", "h": 728913, "t": 7031}, {"n": "Muş", "g": "Eastern Anatolia", "h": 58864, "t": 528}, {"n": "Nevşehir", "g": "Central Anatolia", "h": 16736, "t": 107}, {"n": "Niğde", "g": "Central Anatolia", "h": 44863, "t": 564}, {"n": "Ordu", "g": "Black Sea", "h": 625110, "t": 13001}, {"n": "Osmaniye", "g": "Mediterranean", "h": 69703, "t": 422}, {"n": "Rize", "g": "Black Sea", "h": 115147, "t": 388}, {"n": "Sakarya", "g": "Marmara", "h": 93905, "t": 729}, {"n": "Samsun", "g": "Black Sea", "h": 94885, "t": 926}, {"n": "Siirt", "g": "Southeastern Anatolia", "h": 227097, "t": 3048}, {"n": "Sinop", "g": "Black Sea", "h": 27347, "t": 160}, {"n": "Sivas", "g": "Central Anatolia", "h": 252611, "t": 4003}, {"n": "Tekirdağ", "g": "Marmara", "h": 68187, "t": 724}, {"n": "Tokat", "g": "Black Sea", "h": 52022, "t": 582}, {"n": "Trabzon", "g": "Black Sea", "h": 155829, "t": 781}, {"n": "Tunceli", "g": "Eastern Anatolia", "h": 80684, "t": 199}, {"n": "Uşak", "g": "Aegean", "h": 11784, "t": 67}, {"n": "Van", "g": "Eastern Anatolia", "h": 166937, "t": 2128}, {"n": "Yalova", "g": "Marmara", "h": 20941, "t": 184}, {"n": "Yozgat", "g": "Central Anatolia", "h": 35439, "t": 415}, {"n": "Zonguldak", "g": "Black Sea", "h": 58395, "t": 192}, {"n": "Çanakkale", "g": "Marmara", "h": 96698, "t": 2291}, {"n": "Çankırı", "g": "Central Anatolia", "h": 46897, "t": 136}, {"n": "Çorum", "g": "Black Sea", "h": 39665, "t": 390}, {"n": "İstanbul", "g": "Marmara", "h": 93187, "t": 832}, {"n": "İzmir", "g": "Aegean", "h": 265658, "t": 2884}, {"n": "Şanlıurfa", "g": "Southeastern Anatolia", "h": 194353, "t": 2420}, {"n": "Şırnak", "g": "Southeastern Anatolia", "h": 97655, "t": 684}];
var NS="http://www.w3.org/2000/svg";
function el(n,a,p,t){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;if(p)p.appendChild(e);return e}
function stats(p){var n=p.length,mx=0,my=0,i;for(i=0;i<n;i++){mx+=p[i][0];my+=p[i][1]}mx/=n;my/=n;var q=[0,0,0,0],sxy=0,sxx=0,syy=0;
 p.forEach(function(d){var dx=d[0]-mx,dy=d[1]-my;if(dx>0&&dy>0)q[0]++;else if(dx<0&&dy>0)q[1]++;else if(dx<0&&dy<0)q[2]++;else if(dx>0&&dy<0)q[3]++;sxy+=dx*dy;sxx+=dx*dx;syy+=dy*dy});
 return {n:n,mx:mx,my:my,q:q,qcr:n?(q[0]+q[2]-q[1]-q[3])/n:NaN,r:(n>2&&sxx>0&&syy>0)?sxy/Math.sqrt(sxx*syy):NaN}}
function f2(v){return isFinite(v)?(Math.round(v*100)/100).toFixed(2).replace("-","−"):"–"}
function num(v){return Math.round(v).toLocaleString("en-US")}
function chart(svg,cfg){
 var W=760,H=420,L=68,R=34,T=14,B=54,pw=W-L-R,ph=H-T-B;
 var X=function(v){return L+(v-cfg.x0)/(cfg.x1-cfg.x0)*pw},Y=function(v){return T+ph-(v-cfg.y0)/(cfg.y1-cfg.y0)*ph};
 svg.innerHTML="";var cid="c"+svg.id,cp=el("clipPath",{id:cid},svg);el("rect",{x:L,y:T,width:pw,height:ph},cp);var hg=el("g",{"clip-path":"url(#"+cid+")"},svg);if(cfg.plain){el("rect",{x:L,y:T,width:pw,height:ph,fill:"#FFFDF7"},hg);var gv;for(gv=cfg.x0;gv<=cfg.x1+1e-9;gv+=cfg.xs)el("line",{x1:X(gv),x2:X(gv),y1:T,y2:T+ph,stroke:"#C9DDF0","stroke-width":1},hg);for(gv=cfg.y0;gv<=cfg.y1+1e-9;gv+=cfg.ys)el("line",{x1:L,x2:L+pw,y1:Y(gv),y2:Y(gv),stroke:"#C9DDF0","stroke-width":1},hg)}else{el("image",{href:"petek_background.png",x:L,y:T,width:pw,height:ph,preserveAspectRatio:"xMidYMid slice"},hg);el("rect",{x:L,y:T,width:pw,height:ph,class:"bgdim"},hg);}var g=el("g",{},svg),ax=el("g",{class:"ax"},svg);
 var v;for(v=cfg.x0;v<=cfg.x1+1e-9;v+=cfg.xs){el("line",{x1:X(v),x2:X(v),y1:T+ph,y2:T+ph+4,class:"tick"},g);el("text",{x:X(v),y:T+ph+17,"text-anchor":"middle"},ax,cfg.xf(v))}
 for(v=cfg.y0;v<=cfg.y1+1e-9;v+=cfg.ys){el("line",{x1:L-4,x2:L,y1:Y(v),y2:Y(v),class:"tick"},g);el("text",{x:L-8,y:Y(v)+4,"text-anchor":"end"},ax,cfg.yf(v))}
 el("line",{x1:L,x2:L+pw,y1:T+ph,y2:T+ph,class:"axis"},svg);el("line",{x1:L,x2:L,y1:T,y2:T+ph,class:"axis"},svg);
 el("text",{x:L+pw/2,y:H-10,"text-anchor":"middle",class:"tt"},svg,cfg.xt);
 el("text",{transform:"translate(16 "+(T+ph/2)+") rotate(-90)","text-anchor":"middle",class:"tt"},svg,cfg.yt);
 var s=cfg.stat;
 if(!cfg.noq){el("text",{x:L+pw-8,y:T+18,"text-anchor":"end",class:"ql"},svg,"Q1");el("text",{x:L+8,y:T+18,class:"ql"},svg,"Q2");
 el("text",{x:L+8,y:T+ph-8,class:"ql"},svg,"Q3");el("text",{x:L+pw-8,y:T+ph-8,"text-anchor":"end",class:"ql"},svg,"Q4");}
 cfg.pts.forEach(function(d){var c=el("circle",{cx:X(d.x),cy:Y(d.y),r:cfg.r,class:"pt"+(cfg.plain?" fun":"")+(d.on?"":" off")+(d.hl?" hl":""),"data-id":d.id},svg);
  c.addEventListener("mousemove",function(e){tip(e,d.tip)});c.addEventListener("mouseleave",function(){tip()});
  if(cfg.click)c.addEventListener("click",function(){cfg.click(d.id)});
  if(cfg.lab&&d.on)el("text",{x:X(d.x),y:Y(d.y)-8,"text-anchor":"middle",class:"yl"},svg,d.lab)});
 if(s.n>0){el("line",{x1:X(s.mx),x2:X(s.mx),y1:T,y2:T+ph,stroke:"var(--ml)","stroke-width":1.8,"stroke-dasharray":"7 5","pointer-events":"none"},svg);
  el("line",{x1:L,x2:L+pw,y1:Y(s.my),y2:Y(s.my),stroke:"var(--ml)","stroke-width":1.8,"stroke-dasharray":"7 5","pointer-events":"none"},svg)}
}
var tipEl=document.getElementById("tip");
function tip(e,t){if(!t){tipEl.style.display="none";return}tipEl.innerHTML=t;tipEl.style.display="block";tipEl.style.left=Math.min(e.clientX+14,innerWidth-230)+"px";tipEl.style.top=(e.clientY+14)+"px"}
function statsRow(box,s,sub,hide){var Q=function(v){return hide?"?":v},F=function(v){return hide?"?":f2(v)};
 var h="";[["Q1","upper right"],["Q2","upper left"],["Q3","lower left"],["Q4","lower right"]].forEach(function(q,i){h+='<div class="hex" title="Quadrant '+(i+1)+' ('+q[1]+')"><b>'+Q(s.q[i])+'</b><span>'+q[0]+'</span></div>'});
 h+='<div class="big"><div><div class="k">QCR</div><div class="v">'+F(s.qcr)+'</div></div><div><div class="k">r</div><div class="v">'+F(s.r)+'</div></div><div><div class="k">Points</div><div class="v">'+s.n+'</div></div></div>';
 box.innerHTML=h;if(sub)sub.innerHTML=""}

/* Years */
var yrs=Object.keys(YEARS).map(Number).sort(function(a,b){return a-b});
var sS=document.getElementById("s-start"),sE=document.getElementById("s-end"),cY=document.getElementById("c-years");
var sY=document.getElementById("s-y"),cH=document.getElementById("c-hide");
function drawYears(){
 var a=+sS.value,b=+sE.value,m=sY.value;
 document.getElementById("l-start").textContent="Start year ("+a+")";document.getElementById("l-end").textContent="End year ("+b+")";
 var yv=function(y){return m==="h"?YEARS[y][1]/1e3:YEARS[y][1]*1000/YEARS[y][0]},un=m==="h"?" thousand tons":" kg per hive";
 var pts=yrs.map(function(y){var on=y>=a&&y<=b,x=YEARS[y][0]/1e6,yy=yv(y);return {id:y,x:x,y:yy,on:on,lab:String(y),tip:"<b>"+y+"</b><br>"+x.toFixed(2)+" million hives<br>"+yy.toFixed(1)+un}});
 var sel=pts.filter(function(p){return p.on}).map(function(p){return [p.x,p.y]}),s=stats(sel);
 chart(document.getElementById("svg-years"),m==="h"?{x0:3,x1:10,xs:1,y0:40,y1:140,ys:20,xf:String,yf:String,xt:"Number of hives (millions)",yt:"Honey production (thousand tons)",pts:pts,r:5.5,stat:s,lab:cY.checked}:{x0:3,x1:10,xs:1,y0:8,y1:20,ys:2,xf:String,yf:String,xt:"Number of hives (millions)",yt:"Honey per hive (kg)",pts:pts,r:5.5,stat:s,lab:cY.checked});
 statsRow(document.getElementById("st-years"),s,null,cH.checked);
 document.getElementById("sub-years").innerHTML="Mean number of hives: "+s.mx.toFixed(2)+" million (vertical line). Mean "+(m==="h"?"honey production: "+s.my.toFixed(1)+" thousand tons":"honey per hive: "+s.my.toFixed(1)+" kg")+" (horizontal line)."}
sY.addEventListener("change",drawYears);cH.addEventListener("change",drawYears);
sS.addEventListener("input",function(){if(+sS.value>+sE.value-2)sE.value=+sS.value+2;drawYears()});
sE.addEventListener("input",function(){if(+sE.value<+sS.value+2)sS.value=+sE.value-2;drawYears()});
cY.addEventListener("change",drawYears);

/* Provinces */
var off={},hl=null;var base=stats(PROV.map(function(p){return [p.h,p.t]}));
function drawProv(){
 var pts=PROV.map(function(p){return {id:p.n,x:p.h,y:p.t,on:!off[p.n],hl:hl===p.n,tip:"<b>"+p.n+"</b><br>"+num(p.h)+" hives<br>"+num(p.t)+" tons of honey"}});
 var sel=PROV.filter(function(p){return !off[p.n]}).map(function(p){return [p.h,p.t]}),s=stats(sel);
 var zc=document.getElementById("c-pzoom"),ax=[800000,200000,14000,2000];
 if(zc&&zc.checked&&sel.length){var nice=function(m){var k=Math.pow(10,Math.floor(Math.log10(m))),st=[1,2,5,10].map(function(q){return q*k/ (m/k>5?1:1)}).filter(function(v){return m/v<=6})[0]||k*10;return [Math.ceil(m*1.08/st)*st,st]},a=nice(Math.max.apply(null,sel.map(function(q){return q[0]}))),b=nice(Math.max.apply(null,sel.map(function(q){return q[1]})));ax=[a[0],a[1],b[0],b[1]]}
 chart(document.getElementById("svg-prov"),{x0:0,x1:ax[0],xs:ax[1],y0:0,y1:ax[2],ys:ax[3],xf:function(v){return num(v)},yf:function(v){return num(v)},xt:"Number of hives",yt:"Honey production (tons)",pts:pts,r:5,stat:s,click:toggle});
 statsRow(document.getElementById("st-prov"),s);
 var k=PROV.length-sel.length;
 document.getElementById("removed").textContent=k?k+" province"+(k>1?"s":"")+" removed":"";
 document.getElementById("sub-prov").innerHTML="With all 81 provinces: QCR "+f2(base.qcr)+", r "+f2(base.r)+" (Q1 "+base.q[0]+", Q2 "+base.q[1]+", Q3 "+base.q[2]+", Q4 "+base.q[3]+"). Mean lines use only the provinces that are still on the plot.";
 document.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",off[c.dataset.n]?"false":"true")})}
function toggle(n){if(off[n])delete off[n];else off[n]=1;drawProv()}
(function(){var regs={},order=["Marmara","Aegean","Mediterranean","Central Anatolia","Black Sea","Eastern Anatolia","Southeastern Anatolia"];
 PROV.forEach(function(p){(regs[p.g]=regs[p.g]||[]).push(p.n)});
 var box=document.getElementById("regs"),h="";
 order.forEach(function(g){h+='<details><summary>'+g+'<small>'+regs[g].length+' provinces</small></summary><div class="chips">'+regs[g].sort(function(a,b){return a.localeCompare(b,"tr")}).map(function(n){return '<button class="chip" data-n="'+n+'" aria-pressed="true">'+n+'</button>'}).join("")+'</div></details>'});
 box.innerHTML=h;
 box.addEventListener("click",function(e){var c=e.target.closest(".chip");if(c)toggle(c.dataset.n)});
 function setHl(n){hl=n;document.querySelectorAll("#svg-prov .pt").forEach(function(c){c.classList.toggle("hl",c.getAttribute("data-id")===n)})}
 box.addEventListener("mouseover",function(e){var c=e.target.closest(".chip");setHl(c?c.dataset.n:null)});
 box.addEventListener("mouseleave",function(){setHl(null)});
 box.addEventListener("focusin",function(e){var c=e.target.closest(".chip");if(c)setHl(c.dataset.n)});
 box.addEventListener("focusout",function(){setHl(null)});
})();
document.getElementById("b-restore").addEventListener("click",function(){off={};drawProv()});


/* Lesson 1: class data */
var SAMPLE="Student code,Height (cm),Arm span (cm),Hand length (cm),Birth month (1-12)\n977,162.5,160.0,17.0,4\n923,178.0,183.5,19.0,6\n728,156.0,157.0,17.0,7\n673,154.5,152.5,19.5,3\n245,173.0,175.5,19.0,4\n289,158.5,159.5,17.5,12\n975,161.5,147.5,17.5,1\n587,182.0,186.5,20.5,2\n563,165.0,162.5,20.0,3\n624,180.0,186.0,19.0,4\n986,166.0,165.5,17.0,9\n410,174.5,180.0,19.0,4\n290,188.0,189.5,21.5,7\n744,175.5,178.5,20.0,11\n294,166.0,167.5,18.5,1\n912,168.5,172.0,18.5,8\n651,181.0,185.0,20.0,8\n562,158.5,169.5,18.5,8\n192,184.0,183.5,19.5,7\n196,173.5,176.0,19.5,8\n620,161.5,163.0,18.5,10\n701,156.5,152.5,18.0,4\n899,152.0,155.5,15.5,7\n557,173.0,173.5,19.0,2\n576,161.0,163.5,17.5,8\n109,148.0,171.0,18.0,5\n111,201.0,203.0,22.5,10\n112,186.0,169.0,19.5,2\n";
var cls={head:[],rows:[],ci:0,xi:1,yi:2};
function parseCSV(t){t=t.replace(/^\uFEFF/,"");var first=t.split(/\r?\n/)[0]||"",d=[",",";","\t"].map(function(c){return [c,first.split(c).length]}).sort(function(a,b){return b[1]-a[1]})[0][0];
 var rows=[],row=[],cur="",q=false,i,c;for(i=0;i<t.length;i++){c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){cur+='"';i++}else q=false}else cur+=c}
  else if(c==='"')q=true;else if(c===d){row.push(cur);cur=""}else if(c==="\n"||c==="\r"){if(c==="\r"&&t[i+1]==="\n")i++;row.push(cur);cur="";if(row.some(function(x){return x.trim()!==""}))rows.push(row);row=[]}else cur+=c}
 row.push(cur);if(row.some(function(x){return x.trim()!==""}))rows.push(row);
 return {d:d,head:(rows[0]||[]).map(function(x){return x.trim()}),rows:rows.slice(1)}}
function toNum(s,d){s=String(s==null?"":s).trim();if(d===";"||d==="\t")s=s.replace(",",".");var v=parseFloat(s);return isFinite(v)&&/^-?[0-9.]+$/.test(s)?v:NaN}
function nice(a,b){var r=(b-a)||1,raw=r/6,p=Math.pow(10,Math.floor(Math.log(raw)/Math.LN10)),m=raw/p,st=(m<1.5?1:m<3.5?2:m<7.5?5:10)*p;
 return {x0:Math.floor((a-r*.03)/st)*st,x1:Math.ceil((b+r*.03)/st)*st,s:st}}
function tk(v){return String(Math.round(v*100)/100)}
function loadClass(text){var p=parseCSV(text);if(p.head.length<2||!p.rows.length){document.getElementById("m-class").textContent="This file has no table I can read. Check that it is a CSV with a header row.";return}
 cls.head=p.head;cls.rows=p.rows.map(function(r){return r.map(function(x){return toNum(x,p.d)})});cls.raw=p.rows;
 var numCols=p.head.map(function(h,i){var ok=cls.rows.filter(function(r){return isFinite(r[i])}).length;return ok>=0.8*cls.rows.length});
 var ci=0;p.head.forEach(function(h,i){if(/code|kod|numara|number|id/i.test(h)&&!/month|height|arm|hand/i.test(h)&&ci===0)ci=i});cls.ci=ci;
 var nums=[];numCols.forEach(function(ok,i){if(ok&&i!==ci)nums.push(i)});cls.nums=nums;
 function pick(re,fb){var f=nums.filter(function(i){return re.test(p.head[i])})[0];return f==null?fb:f}
 cls.xi=pick(/height|boy/i,nums[0]);cls.yi=pick(/arm|kula/i,nums.filter(function(i){return i!==cls.xi})[0]);
 var opt=function(idx,sel){return idx.map(function(i){return '<option value="'+i+'"'+(i===sel?" selected":"")+'>'+p.head[i].replace(/</g,"&lt;")+'</option>'}).join("")},all=p.head.map(function(_,i){return i});
 document.getElementById("sel-code").innerHTML=opt(all,ci);document.getElementById("sel-x").innerHTML=opt(nums,cls.xi);document.getElementById("sel-y").innerHTML=opt(nums,cls.yi);
 document.getElementById("class-setup").hidden=false;document.getElementById("m-class").textContent=cls.rows.length+" rows read from the file. The file is read in your browser and is not sent anywhere.";drawClass()}
function drawClass(){var svg=document.getElementById("svg-class"),empty=document.getElementById("e-class"),sub=document.getElementById("sub-class"),stb=document.getElementById("st-class");
 var dot=document.getElementById("sel-view").value==="d";document.getElementById("l-y").hidden=dot;
 if(!cls.rows.length){chart(svg,{x0:0,x1:10,xs:2,y0:0,y1:10,ys:2,xf:tk,yf:tk,xt:"",yt:"",pts:[],r:5,stat:{n:0,q:[0,0,0,0]},noq:true,plain:true});empty.hidden=false;sub.textContent="";stb.innerHTML="";return}
 empty.hidden=true;cls.ci=+document.getElementById("sel-code").value;cls.xi=+document.getElementById("sel-x").value;cls.yi=+document.getElementById("sel-y").value;
 var xn=cls.head[cls.xi],yn=cls.head[cls.yi],mine=document.getElementById("i-code").value.trim(),showC=document.getElementById("c-codes").checked,mean=document.getElementById("c-mean").checked,teach=document.getElementById("c-teach").checked;
 var rows=cls.rows.map(function(r,k){return {c:String(cls.raw[k][cls.ci]).trim(),x:r[cls.xi],y:r[cls.yi]}}).filter(function(r){return isFinite(r.x)&&(dot||isFinite(r.y))});
 var xs=nice(Math.min.apply(null,rows.map(function(r){return r.x})),Math.max.apply(null,rows.map(function(r){return r.x}))),cfg,s;
 if(dot){var bw=(xs.x1-xs.x0)/36,bins={},pts=rows.slice().sort(function(a,b){return a.x-b.x}).map(function(r){var b=Math.floor((r.x-xs.x0)/bw);bins[b]=(bins[b]||0)+1;return {id:r.c,x:r.x,y:bins[b],on:true,lab:r.c,hl:mine&&r.c===mine,tip:"<b>Code "+r.c+"</b><br>"+xn+": "+tk(r.x)}});
  var mx=Math.max.apply(null,pts.map(function(p){return p.y}));cfg={x0:xs.x0,x1:xs.x1,xs:xs.s,y0:0,y1:Math.max(4,mx+1),ys:mx>8?2:1,xf:tk,yf:tk,xt:xn,yt:"Number of students",pts:pts,r:6,stat:{n:0,q:[0,0,0,0]},noq:true,lab:showC,plain:true};
  sub.innerHTML=pts.length+" students. Mean "+xn+": "+tk(pts.reduce(function(a,p){return a+p.x},0)/pts.length);stb.innerHTML=""}
 else{var ys=nice(Math.min.apply(null,rows.map(function(r){return r.y})),Math.max.apply(null,rows.map(function(r){return r.y})));
  var pts2=rows.map(function(r){return {id:r.c,x:r.x,y:r.y,on:true,lab:r.c,hl:mine&&r.c===mine,tip:"<b>Code "+r.c+"</b><br>"+xn+": "+tk(r.x)+"<br>"+yn+": "+tk(r.y)}});
  s=stats(pts2.map(function(p){return [p.x,p.y]}));
  cfg={x0:xs.x0,x1:xs.x1,xs:xs.s,y0:ys.x0,y1:ys.x1,ys:ys.s,xf:tk,yf:tk,xt:xn,yt:yn,pts:pts2,r:6,stat:mean||teach?s:{n:0,q:[0,0,0,0]},noq:!teach,lab:showC,plain:true};
  sub.innerHTML=s.n+" students."+(mean?" Mean "+xn+": "+tk(Math.round(s.mx*100)/100)+" (vertical line). Mean "+yn+": "+tk(Math.round(s.my*100)/100)+" (horizontal line).":"");
  if(teach)statsRow(stb,s);else stb.innerHTML=""}
 if(!mean&&cfg.stat.n)cfg.stat={n:0,q:[0,0,0,0]};
 chart(svg,cfg);
 if(mine){var me=rows.filter(function(r){return r.c===mine})[0];sub.innerHTML+="<br><b>Code "+mine.replace(/</g,"")+":</b> "+(me?xn+" "+tk(me.x)+(dot?"":", "+yn+" "+tk(me.y)):"no dot with this code.")}}
document.getElementById("f-csv").addEventListener("change",function(e){var f=e.target.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){loadClass(String(rd.result))};rd.readAsText(f,"utf-8")});
document.getElementById("b-sample").addEventListener("click",function(){loadClass(SAMPLE)});
document.getElementById("b-clear").addEventListener("click",function(){cls.rows=[];cls.head=[];document.getElementById("class-setup").hidden=true;document.getElementById("f-csv").value="";document.getElementById("i-code").value="";document.getElementById("m-class").textContent="The file is read in your browser. It is not sent anywhere.";drawClass()});
["sel-code","sel-view","sel-x","sel-y","c-mean","c-codes","c-teach"].forEach(function(i){document.getElementById(i).addEventListener("change",drawClass)});
document.getElementById("i-code").addEventListener("input",drawClass);

/* Presets (years) */
document.querySelectorAll(".pre button").forEach(function(b){b.addEventListener("click",function(){sS.value=b.dataset.a;sE.value=b.dataset.b;drawYears()})});
/* Region filter (provinces) */
(function(){var sel=document.getElementById("s-reg"),gs={};PROV.forEach(function(p){gs[p.g]=1});
 ["Marmara","Aegean","Mediterranean","Central Anatolia","Black Sea","Eastern Anatolia","Southeastern Anatolia"].forEach(function(g){var o=document.createElement("option");o.value=g;o.textContent=g;sel.appendChild(o)});
 sel.addEventListener("change",function(){off={};if(sel.value)PROV.forEach(function(p){if(p.g!==sel.value)off[p.n]=1});drawProv()});
 document.getElementById("b-restore").addEventListener("click",function(){sel.value=""})})();
/* Guess r */
var GS=[{t:"Made-up data A",r:.92,sd:3},{t:"Made-up data B",r:-.85,sd:5},{t:"Made-up data C",r:.25,sd:8},{t:"Made-up data D",r:.6,sd:11},{t:"Made-up data E",r:-.4,sd:14},{t:"Made-up data F",r:.05,sd:17}];
function mk(r,seed,n){var st=seed,rnd=function(){st=(st*1664525+1013904223)%4294967296;return (st+1)/4294967297},g=function(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(6.283185307*rnd())},
 a=[],b=[],i,ma=0,mb=0;for(i=0;i<n;i++){a.push(g());b.push(g())}a.forEach(function(v){ma+=v/n});b.forEach(function(v){mb+=v/n});a=a.map(function(v){return v-ma});b=b.map(function(v){return v-mb});
 var sa=Math.sqrt(a.reduce(function(t,v){return t+v*v},0)),k=a.reduce(function(t,v,j){return t+v*b[j]},0)/(sa*sa);b=b.map(function(v,j){return v-k*a[j]});var sb=Math.sqrt(b.reduce(function(t,v){return t+v*v},0));
 return a.map(function(v,j){var u=v/sa*Math.sqrt(n-1),w=(r*v/sa+Math.sqrt(1-r*r)*b[j]/sb)*Math.sqrt(n-1);return [Math.min(9.6,Math.max(.4,5+1.3*u)),Math.min(9.6,Math.max(.4,5+1.3*w))]})}
var gi=0,gd=[],gsl=document.getElementById("g-slider"),gv=document.getElementById("g-val");
function band(r){var a=Math.abs(r);return (a<.3?"weak":a<=.7?"medium":"strong")+" "+(r>0?"positive":r<0?"negative":"")}
function drawGuess(reveal){var g=GS[gi],xy=mk(g.r,g.sd*7919+13,30),pts=xy.map(function(p,i){return {id:i,x:p[0],y:p[1],on:true,tip:"x "+p[0].toFixed(1)+", y "+p[1].toFixed(1)}}),s=stats(xy);
 chart(document.getElementById("svg-guess"),{x0:0,x1:10,xs:2,y0:0,y1:10,ys:2,xf:String,yf:String,xt:"x",yt:"y",r:5.5,pts:pts,stat:s,plain:true,noq:!reveal});
 document.getElementById("g-title").textContent="Graph "+(gi+1)+" of "+GS.length+": "+g.t+" (not real). Each point is one made-up case.";
 if(reveal)statsRow(document.getElementById("st-guess"),s);else document.getElementById("st-guess").innerHTML="";
 return s}
function startGuess(){gi=0;gd=[];gsl.value=0;gv.textContent="0.00";document.getElementById("g-res").textContent="";document.getElementById("g-check").disabled=false;document.getElementById("g-next").disabled=true;document.getElementById("g-next").hidden=false;document.getElementById("g-again").hidden=true;drawGuess(false)}
gsl.addEventListener("input",function(){gv.textContent=(+gsl.value).toFixed(2).replace("-","−")});
document.getElementById("g-check").addEventListener("click",function(){var s=drawGuess(true),gu=+gsl.value,d=Math.abs(gu-s.r);gd.push(d);
 document.getElementById("g-res").innerHTML="Real r = <b>"+f2(s.r)+"</b> ("+band(s.r)+"). Your guess: "+f2(gu)+". Difference: <b>"+d.toFixed(2)+"</b>. QCR = "+f2(s.qcr)+".";
 this.disabled=true;var last=gi===GS.length-1;document.getElementById("g-next").disabled=last;document.getElementById("g-next").hidden=last;
 if(last){var m=gd.reduce(function(a,b){return a+b},0)/gd.length;document.getElementById("g-res").innerHTML+="<br>All six done. Your average difference was <b>"+m.toFixed(2)+"</b>.";document.getElementById("g-again").hidden=false}});
document.getElementById("g-next").addEventListener("click",function(){gi++;gsl.value=0;gv.textContent="0.00";document.getElementById("g-res").textContent="";document.getElementById("g-check").disabled=false;this.disabled=true;drawGuess(false)});
document.getElementById("g-again").addEventListener("click",startGuess);
/* Tabs */
function tab(w){["class","years","prov","guess"].forEach(function(k){var on=k===w;document.getElementById("t-"+k).setAttribute("aria-selected",on);document.getElementById("p-"+k).hidden=!on})}
document.getElementById("t-class").addEventListener("click",function(){tab("class")});
document.getElementById("t-years").addEventListener("click",function(){tab("years")});
document.getElementById("t-prov").addEventListener("click",function(){tab("prov")});
document.getElementById("t-guess").addEventListener("click",function(){tab("guess")});
drawYears();drawProv();startGuess();drawClass();

var CHOC=[["Australia",4.5,5.5,22.0,79.5],["Austria",10.2,24.3,8.0,79.8],["Belgium",4.4,8.6,11.0,78.0],["Brazil",2.9,0.1,197.0,45.0],["Canada",3.9,6.1,34.0,83.0],["China",0.7,0.1,1344.0,38.3],["Denmark",8.5,25.3,6.0,90.0],["Finland",7.3,7.6,5.0,89.4],["France",6.3,9.0,65.0,79.6],["Germany",11.6,12.7,82.0,83.0],["Greece",2.5,1.9,11.0,53.0],["Ireland",8.8,12.7,5.0,76.8],["Italy",3.7,3.3,61.0,56.8],["Japan",1.8,1.5,128.0,79.1],["Netherlands",4.5,11.4,17.0,92.3],["Norway",9.4,25.5,5.0,94.0],["Poland",3.6,3.1,39.0,64.9],["Portugal",2.0,1.9,11.0,57.8],["Spain",3.6,1.7,46.0,67.6],["Sweden",6.4,31.9,9.0,94.0],["Switzerland",11.9,31.5,8.0,85.2],["UK",9.7,18.9,63.0,86.8],["USA",5.3,10.8,312.0,77.9]];
var PENG=[[0,2,39.1,18.7,181.0,3750.0,"M"],[0,2,39.5,17.4,186.0,3800.0,"F"],[0,2,40.3,18.0,195.0,3250.0,"F"],[0,2,null,null,null,null,null],[0,2,36.7,19.3,193.0,3450.0,"F"],[0,2,39.3,20.6,190.0,3650.0,"M"],[0,2,38.9,17.8,181.0,3625.0,"F"],[0,2,39.2,19.6,195.0,4675.0,"M"],[0,2,34.1,18.1,193.0,3475.0,null],[0,2,42.0,20.2,190.0,4250.0,null],[0,2,37.8,17.1,186.0,3300.0,null],[0,2,37.8,17.3,180.0,3700.0,null],[0,2,41.1,17.6,182.0,3200.0,"F"],[0,2,38.6,21.2,191.0,3800.0,"M"],[0,2,34.6,21.1,198.0,4400.0,"M"],[0,2,36.6,17.8,185.0,3700.0,"F"],[0,2,38.7,19.0,195.0,3450.0,"F"],[0,2,42.5,20.7,197.0,4500.0,"M"],[0,2,34.4,18.4,184.0,3325.0,"F"],[0,2,46.0,21.5,194.0,4200.0,"M"],[0,0,37.8,18.3,174.0,3400.0,"F"],[0,0,37.7,18.7,180.0,3600.0,"M"],[0,0,35.9,19.2,189.0,3800.0,"F"],[0,0,38.2,18.1,185.0,3950.0,"M"],[0,0,38.8,17.2,180.0,3800.0,"M"],[0,0,35.3,18.9,187.0,3800.0,"F"],[0,0,40.6,18.6,183.0,3550.0,"M"],[0,0,40.5,17.9,187.0,3200.0,"F"],[0,0,37.9,18.6,172.0,3150.0,"F"],[0,0,40.5,18.9,180.0,3950.0,"M"],[0,1,39.5,16.7,178.0,3250.0,"F"],[0,1,37.2,18.1,178.0,3900.0,"M"],[0,1,39.5,17.8,188.0,3300.0,"F"],[0,1,40.9,18.9,184.0,3900.0,"M"],[0,1,36.4,17.0,195.0,3325.0,"F"],[0,1,39.2,21.1,196.0,4150.0,"M"],[0,1,38.8,20.0,190.0,3950.0,"M"],[0,1,42.2,18.5,180.0,3550.0,"F"],[0,1,37.6,19.3,181.0,3300.0,"F"],[0,1,39.8,19.1,184.0,4650.0,"M"],[0,1,36.5,18.0,182.0,3150.0,"F"],[0,1,40.8,18.4,195.0,3900.0,"M"],[0,1,36.0,18.5,186.0,3100.0,"F"],[0,1,44.1,19.7,196.0,4400.0,"M"],[0,1,37.0,16.9,185.0,3000.0,"F"],[0,1,39.6,18.8,190.0,4600.0,"M"],[0,1,41.1,19.0,182.0,3425.0,"M"],[0,1,37.5,18.9,179.0,2975.0,null],[0,1,36.0,17.9,190.0,3450.0,"F"],[0,1,42.3,21.2,191.0,4150.0,"M"],[0,0,39.6,17.7,186.0,3500.0,"F"],[0,0,40.1,18.9,188.0,4300.0,"M"],[0,0,35.0,17.9,190.0,3450.0,"F"],[0,0,42.0,19.5,200.0,4050.0,"M"],[0,0,34.5,18.1,187.0,2900.0,"F"],[0,0,41.4,18.6,191.0,3700.0,"M"],[0,0,39.0,17.5,186.0,3550.0,"F"],[0,0,40.6,18.8,193.0,3800.0,"M"],[0,0,36.5,16.6,181.0,2850.0,"F"],[0,0,37.6,19.1,194.0,3750.0,"M"],[0,0,35.7,16.9,185.0,3150.0,"F"],[0,0,41.3,21.1,195.0,4400.0,"M"],[0,0,37.6,17.0,185.0,3600.0,"F"],[0,0,41.1,18.2,192.0,4050.0,"M"],[0,0,36.4,17.1,184.0,2850.0,"F"],[0,0,41.6,18.0,192.0,3950.0,"M"],[0,0,35.5,16.2,195.0,3350.0,"F"],[0,0,41.1,19.1,188.0,4100.0,"M"],[0,2,35.9,16.6,190.0,3050.0,"F"],[0,2,41.8,19.4,198.0,4450.0,"M"],[0,2,33.5,19.0,190.0,3600.0,"F"],[0,2,39.7,18.4,190.0,3900.0,"M"],[0,2,39.6,17.2,196.0,3550.0,"F"],[0,2,45.8,18.9,197.0,4150.0,"M"],[0,2,35.5,17.5,190.0,3700.0,"F"],[0,2,42.8,18.5,195.0,4250.0,"M"],[0,2,40.9,16.8,191.0,3700.0,"F"],[0,2,37.2,19.4,184.0,3900.0,"M"],[0,2,36.2,16.1,187.0,3550.0,"F"],[0,2,42.1,19.1,195.0,4000.0,"M"],[0,2,34.6,17.2,189.0,3200.0,"F"],[0,2,42.9,17.6,196.0,4700.0,"M"],[0,2,36.7,18.8,187.0,3800.0,"F"],[0,2,35.1,19.4,193.0,4200.0,"M"],[0,1,37.3,17.8,191.0,3350.0,"F"],[0,1,41.3,20.3,194.0,3550.0,"M"],[0,1,36.3,19.5,190.0,3800.0,"M"],[0,1,36.9,18.6,189.0,3500.0,"F"],[0,1,38.3,19.2,189.0,3950.0,"M"],[0,1,38.9,18.8,190.0,3600.0,"F"],[0,1,35.7,18.0,202.0,3550.0,"F"],[0,1,41.1,18.1,205.0,4300.0,"M"],[0,1,34.0,17.1,185.0,3400.0,"F"],[0,1,39.6,18.1,186.0,4450.0,"M"],[0,1,36.2,17.3,187.0,3300.0,"F"],[0,1,40.8,18.9,208.0,4300.0,"M"],[0,1,38.1,18.6,190.0,3700.0,"F"],[0,1,40.3,18.5,196.0,4350.0,"M"],[0,1,33.1,16.1,178.0,2900.0,"F"],[0,1,43.2,18.5,192.0,4100.0,"M"],[0,0,35.0,17.9,192.0,3725.0,"F"],[0,0,41.0,20.0,203.0,4725.0,"M"],[0,0,37.7,16.0,183.0,3075.0,"F"],[0,0,37.8,20.0,190.0,4250.0,"M"],[0,0,37.9,18.6,193.0,2925.0,"F"],[0,0,39.7,18.9,184.0,3550.0,"M"],[0,0,38.6,17.2,199.0,3750.0,"F"],[0,0,38.2,20.0,190.0,3900.0,"M"],[0,0,38.1,17.0,181.0,3175.0,"F"],[0,0,43.2,19.0,197.0,4775.0,"M"],[0,0,38.1,16.5,198.0,3825.0,"F"],[0,0,45.6,20.3,191.0,4600.0,"M"],[0,0,39.7,17.7,193.0,3200.0,"F"],[0,0,42.2,19.5,197.0,4275.0,"M"],[0,0,39.6,20.7,191.0,3900.0,"F"],[0,0,42.7,18.3,196.0,4075.0,"M"],[0,2,38.6,17.0,188.0,2900.0,"F"],[0,2,37.3,20.5,199.0,3775.0,"M"],[0,2,35.7,17.0,189.0,3350.0,"F"],[0,2,41.1,18.6,189.0,3325.0,"M"],[0,2,36.2,17.2,187.0,3150.0,"F"],[0,2,37.7,19.8,198.0,3500.0,"M"],[0,2,40.2,17.0,176.0,3450.0,"F"],[0,2,41.4,18.5,202.0,3875.0,"M"],[0,2,35.2,15.9,186.0,3050.0,"F"],[0,2,40.6,19.0,199.0,4000.0,"M"],[0,2,38.8,17.6,191.0,3275.0,"F"],[0,2,41.5,18.3,195.0,4300.0,"M"],[0,2,39.0,17.1,191.0,3050.0,"F"],[0,2,44.1,18.0,210.0,4000.0,"M"],[0,2,38.5,17.9,190.0,3325.0,"F"],[0,2,43.1,19.2,197.0,3500.0,"M"],[0,1,36.8,18.5,193.0,3500.0,"F"],[0,1,37.5,18.5,199.0,4475.0,"M"],[0,1,38.1,17.6,187.0,3425.0,"F"],[0,1,41.1,17.5,190.0,3900.0,"M"],[0,1,35.6,17.5,191.0,3175.0,"F"],[0,1,40.2,20.1,200.0,3975.0,"M"],[0,1,37.0,16.5,185.0,3400.0,"F"],[0,1,39.7,17.9,193.0,4250.0,"M"],[0,1,40.2,17.1,193.0,3400.0,"F"],[0,1,40.6,17.2,187.0,3475.0,"M"],[0,1,32.1,15.5,188.0,3050.0,"F"],[0,1,40.7,17.0,190.0,3725.0,"M"],[0,1,37.3,16.8,192.0,3000.0,"F"],[0,1,39.0,18.7,185.0,3650.0,"M"],[0,1,39.2,18.6,190.0,4250.0,"M"],[0,1,36.6,18.4,184.0,3475.0,"F"],[0,1,36.0,17.8,195.0,3450.0,"F"],[0,1,37.8,18.1,193.0,3750.0,"M"],[0,1,36.0,17.1,187.0,3700.0,"F"],[0,1,41.5,18.5,201.0,4000.0,"M"],[1,1,46.5,17.9,192.0,3500.0,"F"],[1,1,50.0,19.5,196.0,3900.0,"M"],[1,1,51.3,19.2,193.0,3650.0,"M"],[1,1,45.4,18.7,188.0,3525.0,"F"],[1,1,52.7,19.8,197.0,3725.0,"M"],[1,1,45.2,17.8,198.0,3950.0,"F"],[1,1,46.1,18.2,178.0,3250.0,"F"],[1,1,51.3,18.2,197.0,3750.0,"M"],[1,1,46.0,18.9,195.0,4150.0,"F"],[1,1,51.3,19.9,198.0,3700.0,"M"],[1,1,46.6,17.8,193.0,3800.0,"F"],[1,1,51.7,20.3,194.0,3775.0,"M"],[1,1,47.0,17.3,185.0,3700.0,"F"],[1,1,52.0,18.1,201.0,4050.0,"M"],[1,1,45.9,17.1,190.0,3575.0,"F"],[1,1,50.5,19.6,201.0,4050.0,"M"],[1,1,50.3,20.0,197.0,3300.0,"M"],[1,1,58.0,17.8,181.0,3700.0,"F"],[1,1,46.4,18.6,190.0,3450.0,"F"],[1,1,49.2,18.2,195.0,4400.0,"M"],[1,1,42.4,17.3,181.0,3600.0,"F"],[1,1,48.5,17.5,191.0,3400.0,"M"],[1,1,43.2,16.6,187.0,2900.0,"F"],[1,1,50.6,19.4,193.0,3800.0,"M"],[1,1,46.7,17.9,195.0,3300.0,"F"],[1,1,52.0,19.0,197.0,4150.0,"M"],[1,1,50.5,18.4,200.0,3400.0,"F"],[1,1,49.5,19.0,200.0,3800.0,"M"],[1,1,46.4,17.8,191.0,3700.0,"F"],[1,1,52.8,20.0,205.0,4550.0,"M"],[1,1,40.9,16.6,187.0,3200.0,"F"],[1,1,54.2,20.8,201.0,4300.0,"M"],[1,1,42.5,16.7,187.0,3350.0,"F"],[1,1,51.0,18.8,203.0,4100.0,"M"],[1,1,49.7,18.6,195.0,3600.0,"M"],[1,1,47.5,16.8,199.0,3900.0,"F"],[1,1,47.6,18.3,195.0,3850.0,"F"],[1,1,52.0,20.7,210.0,4800.0,"M"],[1,1,46.9,16.6,192.0,2700.0,"F"],[1,1,53.5,19.9,205.0,4500.0,"M"],[1,1,49.0,19.5,210.0,3950.0,"M"],[1,1,46.2,17.5,187.0,3650.0,"F"],[1,1,50.9,19.1,196.0,3550.0,"M"],[1,1,45.5,17.0,196.0,3500.0,"F"],[1,1,50.9,17.9,196.0,3675.0,"F"],[1,1,50.8,18.5,201.0,4450.0,"M"],[1,1,50.1,17.9,190.0,3400.0,"F"],[1,1,49.0,19.6,212.0,4300.0,"M"],[1,1,51.5,18.7,187.0,3250.0,"M"],[1,1,49.8,17.3,198.0,3675.0,"F"],[1,1,48.1,16.4,199.0,3325.0,"F"],[1,1,51.4,19.0,201.0,3950.0,"M"],[1,1,45.7,17.3,193.0,3600.0,"F"],[1,1,50.7,19.7,203.0,4050.0,"M"],[1,1,42.5,17.3,187.0,3350.0,"F"],[1,1,52.2,18.8,197.0,3450.0,"M"],[1,1,45.2,16.6,191.0,3250.0,"F"],[1,1,49.3,19.9,203.0,4050.0,"M"],[1,1,50.2,18.8,202.0,3800.0,"M"],[1,1,45.6,19.4,194.0,3525.0,"F"],[1,1,51.9,19.5,206.0,3950.0,"M"],[1,1,46.8,16.5,189.0,3650.0,"F"],[1,1,45.7,17.0,195.0,3650.0,"F"],[1,1,55.8,19.8,207.0,4000.0,"M"],[1,1,43.5,18.1,202.0,3400.0,"F"],[1,1,49.6,18.2,193.0,3775.0,"M"],[1,1,50.8,19.0,210.0,4100.0,"M"],[1,1,50.2,18.7,198.0,3775.0,"F"],[2,0,46.1,13.2,211.0,4500.0,"F"],[2,0,50.0,16.3,230.0,5700.0,"M"],[2,0,48.7,14.1,210.0,4450.0,"F"],[2,0,50.0,15.2,218.0,5700.0,"M"],[2,0,47.6,14.5,215.0,5400.0,"M"],[2,0,46.5,13.5,210.0,4550.0,"F"],[2,0,45.4,14.6,211.0,4800.0,"F"],[2,0,46.7,15.3,219.0,5200.0,"M"],[2,0,43.3,13.4,209.0,4400.0,"F"],[2,0,46.8,15.4,215.0,5150.0,"M"],[2,0,40.9,13.7,214.0,4650.0,"F"],[2,0,49.0,16.1,216.0,5550.0,"M"],[2,0,45.5,13.7,214.0,4650.0,"F"],[2,0,48.4,14.6,213.0,5850.0,"M"],[2,0,45.8,14.6,210.0,4200.0,"F"],[2,0,49.3,15.7,217.0,5850.0,"M"],[2,0,42.0,13.5,210.0,4150.0,"F"],[2,0,49.2,15.2,221.0,6300.0,"M"],[2,0,46.2,14.5,209.0,4800.0,"F"],[2,0,48.7,15.1,222.0,5350.0,"M"],[2,0,50.2,14.3,218.0,5700.0,"M"],[2,0,45.1,14.5,215.0,5000.0,"F"],[2,0,46.5,14.5,213.0,4400.0,"F"],[2,0,46.3,15.8,215.0,5050.0,"M"],[2,0,42.9,13.1,215.0,5000.0,"F"],[2,0,46.1,15.1,215.0,5100.0,"M"],[2,0,44.5,14.3,216.0,4100.0,null],[2,0,47.8,15.0,215.0,5650.0,"M"],[2,0,48.2,14.3,210.0,4600.0,"F"],[2,0,50.0,15.3,220.0,5550.0,"M"],[2,0,47.3,15.3,222.0,5250.0,"M"],[2,0,42.8,14.2,209.0,4700.0,"F"],[2,0,45.1,14.5,207.0,5050.0,"F"],[2,0,59.6,17.0,230.0,6050.0,"M"],[2,0,49.1,14.8,220.0,5150.0,"F"],[2,0,48.4,16.3,220.0,5400.0,"M"],[2,0,42.6,13.7,213.0,4950.0,"F"],[2,0,44.4,17.3,219.0,5250.0,"M"],[2,0,44.0,13.6,208.0,4350.0,"F"],[2,0,48.7,15.7,208.0,5350.0,"M"],[2,0,42.7,13.7,208.0,3950.0,"F"],[2,0,49.6,16.0,225.0,5700.0,"M"],[2,0,45.3,13.7,210.0,4300.0,"F"],[2,0,49.6,15.0,216.0,4750.0,"M"],[2,0,50.5,15.9,222.0,5550.0,"M"],[2,0,43.6,13.9,217.0,4900.0,"F"],[2,0,45.5,13.9,210.0,4200.0,"F"],[2,0,50.5,15.9,225.0,5400.0,"M"],[2,0,44.9,13.3,213.0,5100.0,"F"],[2,0,45.2,15.8,215.0,5300.0,"M"],[2,0,46.6,14.2,210.0,4850.0,"F"],[2,0,48.5,14.1,220.0,5300.0,"M"],[2,0,45.1,14.4,210.0,4400.0,"F"],[2,0,50.1,15.0,225.0,5000.0,"M"],[2,0,46.5,14.4,217.0,4900.0,"F"],[2,0,45.0,15.4,220.0,5050.0,"M"],[2,0,43.8,13.9,208.0,4300.0,"F"],[2,0,45.5,15.0,220.0,5000.0,"M"],[2,0,43.2,14.5,208.0,4450.0,"F"],[2,0,50.4,15.3,224.0,5550.0,"M"],[2,0,45.3,13.8,208.0,4200.0,"F"],[2,0,46.2,14.9,221.0,5300.0,"M"],[2,0,45.7,13.9,214.0,4400.0,"F"],[2,0,54.3,15.7,231.0,5650.0,"M"],[2,0,45.8,14.2,219.0,4700.0,"F"],[2,0,49.8,16.8,230.0,5700.0,"M"],[2,0,46.2,14.4,214.0,4650.0,null],[2,0,49.5,16.2,229.0,5800.0,"M"],[2,0,43.5,14.2,220.0,4700.0,"F"],[2,0,50.7,15.0,223.0,5550.0,"M"],[2,0,47.7,15.0,216.0,4750.0,"F"],[2,0,46.4,15.6,221.0,5000.0,"M"],[2,0,48.2,15.6,221.0,5100.0,"M"],[2,0,46.5,14.8,217.0,5200.0,"F"],[2,0,46.4,15.0,216.0,4700.0,"F"],[2,0,48.6,16.0,230.0,5800.0,"M"],[2,0,47.5,14.2,209.0,4600.0,"F"],[2,0,51.1,16.3,220.0,6000.0,"M"],[2,0,45.2,13.8,215.0,4750.0,"F"],[2,0,45.2,16.4,223.0,5950.0,"M"],[2,0,49.1,14.5,212.0,4625.0,"F"],[2,0,52.5,15.6,221.0,5450.0,"M"],[2,0,47.4,14.6,212.0,4725.0,"F"],[2,0,50.0,15.9,224.0,5350.0,"M"],[2,0,44.9,13.8,212.0,4750.0,"F"],[2,0,50.8,17.3,228.0,5600.0,"M"],[2,0,43.4,14.4,218.0,4600.0,"F"],[2,0,51.3,14.2,218.0,5300.0,"M"],[2,0,47.5,14.0,212.0,4875.0,"F"],[2,0,52.1,17.0,230.0,5550.0,"M"],[2,0,47.5,15.0,218.0,4950.0,"F"],[2,0,52.2,17.1,228.0,5400.0,"M"],[2,0,45.5,14.5,212.0,4750.0,"F"],[2,0,49.5,16.1,224.0,5650.0,"M"],[2,0,44.5,14.7,214.0,4850.0,"F"],[2,0,50.8,15.7,226.0,5200.0,"M"],[2,0,49.4,15.8,216.0,4925.0,"M"],[2,0,46.9,14.6,222.0,4875.0,"F"],[2,0,48.4,14.4,203.0,4625.0,"F"],[2,0,51.1,16.5,225.0,5250.0,"M"],[2,0,48.5,15.0,219.0,4850.0,"F"],[2,0,55.9,17.0,228.0,5600.0,"M"],[2,0,47.2,15.5,215.0,4975.0,"F"],[2,0,49.1,15.0,228.0,5500.0,"M"],[2,0,47.3,13.8,216.0,4725.0,null],[2,0,46.8,16.1,215.0,5500.0,"M"],[2,0,41.7,14.7,210.0,4700.0,"F"],[2,0,53.4,15.8,219.0,5500.0,"M"],[2,0,43.3,14.0,208.0,4575.0,"F"],[2,0,48.1,15.1,209.0,5500.0,"M"],[2,0,50.5,15.2,216.0,5000.0,"F"],[2,0,49.8,15.9,229.0,5950.0,"M"],[2,0,43.5,15.2,213.0,4650.0,"F"],[2,0,51.5,16.3,230.0,5500.0,"M"],[2,0,46.2,14.1,217.0,4375.0,"F"],[2,0,55.1,16.0,230.0,5850.0,"M"],[2,0,44.5,15.7,217.0,4875.0,null],[2,0,48.8,16.2,222.0,6000.0,"M"],[2,0,47.2,13.7,214.0,4925.0,"F"],[2,0,null,null,null,null,null],[2,0,46.8,14.3,215.0,4850.0,"F"],[2,0,50.4,15.7,222.0,5750.0,"M"],[2,0,45.2,14.8,212.0,5200.0,"F"],[2,0,49.9,16.1,213.0,5400.0,"M"]];

/* ===== Lesson 4 (Chocolate & Nobel) and Lesson 5 (Penguins) ===== */
(function(){
var NSv="http://www.w3.org/2000/svg";
function E(n,a,p,t){var e=document.createElementNS(NSv,n);for(var k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;if(p)p.appendChild(e);return e}
function ticks(a,b,s){var o=[],v;for(v=a;v<=b+1e-9;v+=s)o.push(Math.round(v*1000)/1000);return o}
/* scatter with per-point colours, halo labels, no label overlap */
function sc(svg,cfg){
 var W=760,H=420,L=64,R=26,T=14,B=54,pw=W-L-R,ph=H-T-B;
 var X=function(v){return L+(v-cfg.x0)/(cfg.x1-cfg.x0)*pw},Y=function(v){return T+ph-(v-cfg.y0)/(cfg.y1-cfg.y0)*ph};
 svg.innerHTML="";
 var cp=E("clipPath",{id:"cp-"+svg.id},svg);E("rect",{x:L,y:T,width:pw,height:ph},cp);
 E("rect",{x:L,y:T,width:pw,height:ph,fill:"#FFFFFF"},svg);
 var g=E("g",{"clip-path":"url(#cp-"+svg.id+")"},svg),ax=E("g",{class:"ax"},svg);
 ticks(cfg.x0,cfg.x1,cfg.xs).forEach(function(v){E("line",{x1:X(v),x2:X(v),y1:T,y2:T+ph,stroke:"#ECE6EE","stroke-width":1},g);E("line",{x1:X(v),x2:X(v),y1:T+ph,y2:T+ph+4,class:"tick"},svg);E("text",{x:X(v),y:T+ph+17,"text-anchor":"middle"},ax,cfg.xf(v))});
 ticks(cfg.y0,cfg.y1,cfg.ys).forEach(function(v){E("line",{x1:L,x2:L+pw,y1:Y(v),y2:Y(v),stroke:"#ECE6EE","stroke-width":1},g);E("line",{x1:L-4,x2:L,y1:Y(v),y2:Y(v),class:"tick"},svg);E("text",{x:L-8,y:Y(v)+4,"text-anchor":"end"},ax,cfg.yf(v))});
 E("line",{x1:L,x2:L+pw,y1:T+ph,y2:T+ph,class:"axis"},svg);E("line",{x1:L,x2:L,y1:T,y2:T+ph,class:"axis"},svg);
 E("text",{x:L+pw/2,y:H-10,"text-anchor":"middle",class:"tt"},svg,cfg.xt);
 E("text",{transform:"translate(16 "+(T+ph/2)+") rotate(-90)","text-anchor":"middle",class:"tt"},svg,cfg.yt);
 var s=cfg.stat;
 if(cfg.showQ){E("text",{x:L+pw-8,y:T+18,"text-anchor":"end",class:"ql"},svg,"Q1");E("text",{x:L+8,y:T+18,class:"ql"},svg,"Q2");E("text",{x:L+8,y:T+ph-8,class:"ql"},svg,"Q3");E("text",{x:L+pw-8,y:T+ph-8,"text-anchor":"end",class:"ql"},svg,"Q4")}
 if(s.n>0){E("line",{x1:X(s.mx),x2:X(s.mx),y1:T,y2:T+ph,class:"mline"},svg);E("line",{x1:L,x2:L+pw,y1:Y(s.my),y2:Y(s.my),class:"mline"},svg)}
 /* off points first (under), then on points */
 var order=cfg.pts.slice().sort(function(a,b){return (a.on?1:0)-(b.on?1:0)});
 order.forEach(function(d){
  var c=E("circle",{cx:X(d.x),cy:Y(d.y),r:d.on?cfg.r:cfg.r,class:"pt2"+(d.on?"":" off2")+(d.ring?" ring2":""),"data-id":d.id},svg);
  if(d.on){c.setAttribute("fill",d.col);c.setAttribute("fill-opacity",cfg.alpha||1)}
  c.addEventListener("mousemove",function(e){tip(e,d.tip)});c.addEventListener("mouseleave",function(){tip()});
  if(cfg.click)c.addEventListener("click",function(){cfg.click(d.id)})});
 if(cfg.labels){
  var placed=[],cand=[[0,-10,"middle"],[0,18,"middle"],[11,4,"start"],[-11,4,"end"],[0,-22,"middle"],[0,30,"middle"]];
  cfg.pts.filter(function(d){return d.on&&d.lab}).sort(function(a,b){return b.x*0+b.y-a.y}).forEach(function(d){
   var w=d.lab.length*6.4,h=12,px=X(d.x),py=Y(d.y),pick=cand[0],i,k;
   for(i=0;i<cand.length;i++){var cx=px+cand[i][0],cy=py+cand[i][1],x0=cand[i][2]==="middle"?cx-w/2:cand[i][2]==="start"?cx:cx-w,ok=x0>L&&x0+w<L+pw&&cy-h>T&&cy<T+ph;
    for(k=0;k<placed.length&&ok;k++){var p=placed[k];if(x0<p[0]+p[2]&&x0+w>p[0]&&cy-h<p[1]&&cy>p[1]-p[3])ok=false}
    if(ok){pick=cand[i];break}}
   var cx2=px+pick[0],cy2=py+pick[1],xx=pick[2]==="middle"?cx2-w/2:pick[2]==="start"?cx2:cx2-w;placed.push([xx,cy2,w,h]);
   E("text",{x:cx2,y:cy2,"text-anchor":pick[2],class:"lab2"},svg,d.lab)})}
}
/* ---------- Lesson 4: chocolate and Nobel ---------- */
var cOff={},cHl=null;
var cSel=document.getElementById("s-cx"),cHide=document.getElementById("c-chide"),cLab=document.getElementById("c-clab");
function drawChoc(){
 if(!cSel)return;var xv=cSel.value,xi=xv==="c"?1:4;
 var pts=CHOC.map(function(r){var on=!cOff[r[0]];return {id:r[0],x:r[xi],y:r[2],on:on,col:"#E8736B",ring:r[0]==="Sweden",lab:r[0],
  tip:"<b>"+r[0]+"</b><br>Chocolate: "+r[1]+" kg per person<br>Nobel prizes: "+r[2]+" per 10 million<br>Population: "+r[3]+" million<br>Internet users: "+r[4]+" per 100"}});
 var sel=CHOC.filter(function(r){return !cOff[r[0]]}).map(function(r){return [r[xi],r[2]]}),s=stats(sel),hide=cHide.checked;
 sc(document.getElementById("svg-choc"),{x0:xv==="c"?0:30,x1:xv==="c"?14:100,xs:xv==="c"?2:10,y0:0,y1:35,ys:5,xf:function(v){return v},yf:function(v){return v},
  xt:xv==="c"?"Chocolate eaten (kg per person per year)":"Internet users (per 100 people)",yt:"Nobel prizes per 10 million people",pts:pts,r:6.5,stat:s,labels:cLab.checked,showQ:true,alpha:.92,click:function(id){if(cOff[id])delete cOff[id];else cOff[id]=1;drawChoc()}});
 statsRow(document.getElementById("st-choc"),s,null,hide);
 var base=stats(CHOC.map(function(r){return [r[xi],r[2]]})),k=CHOC.length-sel.length;
 document.getElementById("sub-choc").innerHTML=(k?"<b>"+k+" country removed.</b> ":"")+(hide?"Numbers are hidden. Count the dots in each quadrant first.":"With all 23 countries: QCR "+f2(base.qcr)+", r "+f2(base.r)+" (Q1 "+base.q[0]+", Q2 "+base.q[1]+", Q3 "+base.q[2]+", Q4 "+base.q[3]+"). Mean lines use only the countries still on the plot.");
 document.getElementById("b-sw").textContent=cOff["Sweden"]?"Put Sweden back":"Remove Sweden";
}
if(cSel){cSel.addEventListener("change",drawChoc);cHide.addEventListener("change",drawChoc);cLab.addEventListener("change",drawChoc);
 document.getElementById("b-sw").addEventListener("click",function(){if(cOff["Sweden"])delete cOff["Sweden"];else cOff["Sweden"]=1;drawChoc()});
 document.getElementById("b-cput").addEventListener("click",function(){cOff={};drawChoc()});drawChoc()}
/* ---------- Lesson 5: penguins ---------- */
var SPN=["Adelie","Chinstrap","Gentoo"],SPC=["#E8736B","#8E6BB5","#2F9E92"],ISN=["Biscoe","Dream","Torgersen"];
var VARS={bl:{i:2,n:"Bill length (mm)",a:30,b:60,s:5},bd:{i:3,n:"Bill depth (mm)",a:12,b:22,s:2},fl:{i:4,n:"Flipper length (mm)",a:170,b:240,s:10},bm:{i:5,n:"Body mass (g)",a:2500,b:6500,s:500}};
var pOff={};
var pX=document.getElementById("s-px"),pY=document.getElementById("s-py"),pCol=document.getElementById("c-pcol"),pHide=document.getElementById("c-phide"),pChips=document.getElementById("p-chips");
function drawPeng(){
 if(!pX)return;var vx=VARS[pX.value],vy=VARS[pY.value],col=pCol.checked,hide=pHide.checked;
 var rows=PENG.filter(function(r){return !pOff[r[0]]}),ok=rows.filter(function(r){return r[vx.i]!=null&&r[vy.i]!=null}),miss=rows.length-ok.length;
 var pts=ok.map(function(r,i){return {id:"p"+i,x:r[vx.i],y:r[vy.i],on:true,col:col?SPC[r[0]]:"#5B6A8F",
  tip:"<b>"+SPN[r[0]]+"</b> penguin<br>Island: "+ISN[r[1]]+"<br>Sex: "+(r[6]==="M"?"male":r[6]==="F"?"female":"not recorded")+"<br>"+vx.n+": "+r[vx.i]+"<br>"+vy.n+": "+r[vy.i]}});
 var s=stats(ok.map(function(r){return [r[vx.i],r[vy.i]]}));
 sc(document.getElementById("svg-peng"),{x0:vx.a,x1:vx.b,xs:vx.s,y0:vy.a,y1:vy.b,ys:vy.s,xf:function(v){return v},yf:function(v){return v},xt:vx.n,yt:vy.n,pts:pts,r:4.2,stat:s,labels:false,showQ:true,alpha:.8});
 statsRow(document.getElementById("st-peng"),s,null,hide);
 var allMiss=PENG.filter(function(r){return r[vx.i]==null||r[vy.i]==null}).length;
 var h="<b>"+ok.length+" penguins drawn.</b> "+(allMiss?allMiss+" rows have a missing number for this pair and are not drawn. ":"")+"Total rows in the file: "+PENG.length+".";
 document.getElementById("sub-peng").innerHTML=h;
 var box=document.getElementById("sp-table");
 if(col&&!hide){var t='<table class="sptab"><tr><th>Inside each species</th><th>Penguins</th><th>QCR</th><th>r</th></tr>';
  [0,1,2].forEach(function(k){if(pOff[k])return;var sp=ok.filter(function(r){return r[0]===k}).map(function(r){return [r[vx.i],r[vy.i]]}),q=stats(sp);
   t+='<tr><td><span class="dot" style="background:'+SPC[k]+'"></span>'+SPN[k]+'</td><td>'+q.n+'</td><td>'+f2(q.qcr)+'</td><td>'+f2(q.r)+'</td></tr>'});
  t+='<tr class="all"><td>All shown together</td><td>'+s.n+'</td><td>'+f2(s.qcr)+'</td><td>'+f2(s.r)+'</td></tr></table>';box.innerHTML=t;box.hidden=false}
 else{box.innerHTML="";box.hidden=true}
 if(pChips){pChips.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",pOff[b.dataset.k]?"false":"true")})}
}
if(pX){[pX,pY,pCol,pHide].forEach(function(e){e.addEventListener("change",drawPeng)});
 pChips.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){var k=+b.dataset.k;if(pOff[k])delete pOff[k];else pOff[k]=1;drawPeng()})});drawPeng()}
/* ---------- Lesson 3: show only chosen provinces ---------- */
(function(){var inp=document.getElementById("i-psub");if(!inp)return;
 var fold=function(t){return t.toLowerCase().replace(/ı/g,"i").replace(/â/g,"a").replace(/î/g,"i").replace(/û/g,"u").replace(/ç/g,"c").replace(/ğ/g,"g").replace(/ö/g,"o").replace(/ş/g,"s").replace(/ü/g,"u").replace(/i̇/g,"i").replace(/\s+/g," ").trim()};
 var shown=function(){return PROV.filter(function(p){return !off[p.n]})};
 function parse(){var miss=[],ok=[];inp.value.split(",").forEach(function(w){var f=fold(w);if(!f)return;var p=PROV.filter(function(q){return fold(q.n)===f})[0];if(p)ok.push(p.n);else miss.push(w.trim())});return {ok:ok,miss:miss}}
 document.getElementById("b-psub").addEventListener("click",function(){var r=parse();if(!r.ok.length){document.getElementById("m-psub").textContent=" No province found. Check the spelling.";return}
  var reg=document.getElementById("s-reg");if(reg)reg.value="";off={};PROV.forEach(function(p){if(r.ok.indexOf(p.n)<0)off[p.n]=1});drawProv();
  document.getElementById("m-psub").textContent=" "+r.ok.length+" provinces shown."+(r.miss.length?" Not found: "+r.miss.join(", ")+".":"")});
 document.getElementById("b-padd").addEventListener("click",function(){var r=parse();if(!r.ok.length){document.getElementById("m-psub").textContent=" Type a province name first.";return}
  r.ok.forEach(function(n){delete off[n]});drawProv();inp.value="";document.getElementById("m-psub").textContent=" "+shown().length+" provinces shown."})})();
/* tabs: add the two new ones */
window.tab=function(w){["class","years","prov","choc","guess","peng"].forEach(function(k){var on=k===w,t=document.getElementById("t-"+k),p=document.getElementById("p-"+k);if(t){t.setAttribute("aria-selected",on);p.hidden=!on}})};
["choc","peng"].forEach(function(k){var t=document.getElementById("t-"+k);if(t)t.addEventListener("click",function(){window.tab(k)})});
})();

/* ===== Homework 4: My data ===== */
(function(){
var M={head:[],rows:[],raw:[],off:{}},EX="Plane,Wing length (cm),Flight distance (m)\n1,17.0,9.5\n2,20.2,10.0\n3,15.3,7.5\n4,9.1,6.9\n5,17.3,10.3\n6,9.7,6.6\n7,19.0,12.8\n8,16.0,9.4\n9,8.1,6.9\n10,11.6,8.1\n11,13.8,9.8\n12,12.6,9.7\n13,18.3,10.6\n14,12.2,8.0\n15,9.9,7.2\n16,14.5,6.4";
var $=function(i){return document.getElementById(i)};
function opt(idx,sel){return idx.map(function(i){return '<option value="'+i+'"'+(i===sel?" selected":"")+'>'+M.head[i].replace(/</g,"&lt;")+'</option>'}).join("")}
function load(text){var p=parseCSV(text),msg=$("m-mine");
 if(p.head.length<2||!p.rows.length){msg.textContent="I cannot read a table here. Write the column names in the first row and one case in each row, with commas or tabs between the columns.";return}
 M.head=p.head;M.raw=p.rows;M.rows=p.rows.map(function(r){return r.map(function(x){return toNum(x,p.d)})});M.off={};
 var nums=[];p.head.forEach(function(h,i){if(M.rows.filter(function(r){return isFinite(r[i])}).length>=0.8*M.rows.length)nums.push(i)});
 if(nums.length<2){msg.textContent="I need at least two columns of numbers. Check that the numbers do not have units inside the cells (write the unit in the column name).";return}
 var seq=function(i){var v=M.rows.map(function(r){return r[i]});return v.every(function(x,k){return x===k+1})};var idc=nums.filter(function(i){return i===0&&/^(id|no\.?|nr|#|name|code|plane|case|row|student|number)/i.test(p.head[i])});
 var all=p.head.map(function(_,i){return i}),ni=all.filter(function(i){return nums.indexOf(i)<0||idc.indexOf(i)>=0}),nm=nums.filter(function(i){return idc.indexOf(i)<0}),xi=nm[0],yi=nm[1];nums=nm;if(nums.length<2){msg.textContent="I need at least two columns of numbers (not counting a name or number column).";return}
 $("sel-mname").innerHTML='<option value="-1">(row number)</option>'+opt(ni.length?ni:[],ni[0]);
 $("sel-mx").innerHTML=opt(nums,xi);$("sel-my").innerHTML=opt(nums,yi);$("mine-setup").hidden=false;
 msg.textContent=M.rows.length+" rows read. Choose the columns for x and y. Your data stay in your browser and are not sent anywhere.";draw()}
function draw(){var svg=$("svg-mine"),empty=$("e-mine"),sub=$("sub-mine"),stb=$("st-mine");
 if(!M.rows.length){chart(svg,{x0:0,x1:10,xs:2,y0:0,y1:10,ys:2,xf:tk,yf:tk,xt:"",yt:"",pts:[],r:5,stat:{n:0,q:[0,0,0,0]},noq:true,plain:true});empty.hidden=false;sub.textContent="";stb.innerHTML="";return}
 empty.hidden=true;var xi=+$("sel-mx").value,yi=+$("sel-my").value,ni=+$("sel-mname").value,xn=M.head[xi],yn=M.head[yi],mean=$("c-mmean").checked,hide=$("c-mhide").checked;
 var rows=[];M.rows.forEach(function(r,k){if(isFinite(r[xi])&&isFinite(r[yi]))rows.push({k:k,n:ni>=0?String(M.raw[k][ni]).trim():String(k+1),x:r[xi],y:r[yi]})});
 if(rows.length<2){sub.textContent="Fewer than two complete rows. Check the columns you chose.";stb.innerHTML="";return}
 var xs=nice(Math.min.apply(null,rows.map(function(r){return r.x})),Math.max.apply(null,rows.map(function(r){return r.x}))),ys=nice(Math.min.apply(null,rows.map(function(r){return r.y})),Math.max.apply(null,rows.map(function(r){return r.y})));
 var pts=rows.map(function(r){return {id:String(r.k),x:r.x,y:r.y,on:!M.off[r.k],lab:r.n,tip:"<b>"+r.n.replace(/</g,"&lt;")+"</b><br>"+xn+": "+tk(r.x)+"<br>"+yn+": "+tk(r.y)+"<br><i>Click to take out or put back</i>"}});
 var s=stats(pts.filter(function(p){return p.on}).map(function(p){return [p.x,p.y]}));
 chart(svg,{x0:xs.x0,x1:xs.x1,xs:xs.s,y0:ys.x0,y1:ys.x1,ys:ys.s,xf:tk,yf:tk,xt:xn,yt:yn,pts:pts,r:6,stat:mean?s:{n:0,q:[0,0,0,0]},noq:!mean,plain:true,lab:$("c-mname").checked,click:function(id){if(M.off[id])delete M.off[id];else M.off[id]=1;draw()}});
 var out=Object.keys(M.off).length;
 sub.innerHTML=s.n+" points used"+(out?", "+out+" taken out (empty circles). Write each one in your data diary.":".")+(mean?" Mean "+xn+": "+tk(Math.round(s.mx*100)/100)+" (vertical line). Mean "+yn+": "+tk(Math.round(s.my*100)/100)+" (horizontal line).":"");
 statsRow(stb,s,null,hide)}
$("f-mine").addEventListener("change",function(e){var f=e.target.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){load(String(rd.result))};rd.readAsText(f,"utf-8")});
$("b-mdraw").addEventListener("click",function(){load($("ta-mine").value)});
$("b-mex").addEventListener("click",function(){$("ta-mine").value=EX;load(EX)});
$("b-mrestore").addEventListener("click",function(){M.off={};draw()});
$("b-mclear").addEventListener("click",function(){M={head:[],rows:[],raw:[],off:{}};$("ta-mine").value="";$("f-mine").value="";$("mine-setup").hidden=true;$("m-mine").textContent="";draw()});
["sel-mname","sel-mx","sel-my","c-mmean","c-mhide","c-mname"].forEach(function(i){$(i).addEventListener("change",draw)});
var ALL=["class","years","prov","choc","guess","peng","mine"];
window.tab=function(w){ALL.forEach(function(k){var on=k===w,t=$("t-"+k),p=$("p-"+k);if(t){t.setAttribute("aria-selected",on);p.hidden=!on}})};
$("t-mine").addEventListener("click",function(){window.tab("mine")});
draw();
})();
