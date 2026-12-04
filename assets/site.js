/* Koshari Afandina — site scripts (split from index.html for browser caching; blocks kept in original order) */
(function(){var r=document.documentElement,t=document.querySelector(".topbar"),n=document.querySelector(".catnav");if(!t||!n)return;function e(){r.style.setProperty("--topbar-h",t.offsetHeight+"px"),r.style.setProperty("--catnav-h",n.offsetHeight+"px")}if(e(),window.addEventListener("resize",e),window.addEventListener("load",e),document.fonts&&document.fonts.ready)document.fonts.ready.then(e);if(window.ResizeObserver){var o=new ResizeObserver(e);o.observe(t),o.observe(n)}})();
;
var D=[{id:"koshari",name:"الكشري",img:"assets/hero-koshari.webp",alt:"طبق كشري",items:[{n:"علبة ميجا",p:25,d:"كشري أفندينا الأصلي: رز وعدس ومكرونة وحمص، صلصة وتقلية ودقة وشطة."},{n:"علبة وسط",p:30,d:"نفس الخلطة الأصلية بحجم وسط يشبّع."},{n:"علبة سوبر",p:40,d:"حجم أكبر بمكونات أكتر… للجوعان بجد."},{n:"علبة كينج",p:50,d:"علبة الملك: كمية وفيرة من كل المكونات."},{n:"علبة سوبر كينج",p:60,d:"أكبر علبة عندنا، تكفي وتزيد."}]},{id:"pasta-plain",name:"مكرونة سادة",img:"assets/pasta.webp",alt:"طبق مكرونة بالصلصة",items:[{n:"علبة ميجا",p:25,d:"مكرونة بصلصة الطماطم المتسبكة على أصولها."},{n:"علبة وسط",p:30,d:"مكرونة سادة بالصلصة، حجم وسط."},{n:"علبة سوبر",p:40,d:"مكرونة سادة بالصلصة، حجم سوبر."},{n:"علبة كينج",p:50,d:"مكرونة سادة بالصلصة، حجم كينج."},{n:"علبة سوبر كينج",p:60,d:"أكبر حجم من المكرونة السادة بالصلصة."}]},{id:"pasta-meat",name:"مكرونة باللحمة أو الكبدة",img:"assets/pasta-meat.webp",alt:"مكرونة باللحمة أو الكبدة",items:[{n:"علبة وسط",p:40,d:"مكرونة باللحمة أو الكبدة، حجم وسط."},{n:"علبة كينج",p:50,d:"مكرونة باللحمة أو الكبدة، حجم كينج."},{n:"علبة سوبر كينج",p:60,d:"مكرونة باللحمة أو الكبدة، أكبر حجم."}]},{id:"tagine",name:"طواجن",img:"assets/tagine-mozz.webp",alt:"طاجن فرن",items:[{n:"طاجن باللحمة",p:40,d:"طاجن فرن باللحمة والصلصة، بيطلع سخن مولّع."},{n:"طاجن بالكبدة",p:40,d:"طاجن فرن بالكبدة المتبلة."},{n:"طاجن بالفراخ",p:50,d:"طاجن فرن بقطع الفراخ والصلصة."}]},{id:"tagine-mozz",name:"طواجن موتزريلا",img:"assets/tagine-mozz.webp",alt:"طاجن بالموتزريلا",items:[{n:"طاجن لحمة بالموتزريلا",p:55,d:"طاجن لحمة متغطي بموتزريلا سايحة من الفرن."},{n:"طاجن كبدة بالموتزريلا",p:55,d:"طاجن كبدة بالموتزريلا السايحة."},{n:"طاجن فراخ بالموتزريلا",p:65,d:"طاجن فراخ بالموتزريلا… أكتر طاجن بيطلب عندنا."}]},{id:"tagine-mix",name:"طواجن ميكس كشري",img:"assets/tagine-mix.webp",alt:"طاجن ميكس كشري",items:[{n:"طاجن لحمة + كشري",p:55,d:"ميكس الكشري مع طاجن اللحمة في طبق واحد."},{n:"طاجن كبدة + كشري",p:55,d:"ميكس الكشري مع طاجن الكبدة."},{n:"طاجن فراخ + كشري",p:65,d:"ميكس الكشري مع طاجن الفراخ."}]},{id:"hawawshi",name:"حواوشي بلدي",img:"assets/hawawshi.webp",alt:"حواوشي بلدي",items:[{n:"سادة",p:25,d:"رغيف حواوشي بلدي باللحمة المتبلة، مقرمش من برّه وطري من جوّه."},{n:"حواوشي بالموتزريلا",p:45,d:"حواوشي بلدي محشي لحمة وموتزريلا سايحة."}]},{id:"extras",name:"إضافات",img:"assets/additions.webp",alt:"إضافات الكشري",items:[{n:"توست",p:10,d:"إضافة توست مع طلبك."},{n:"تقلية",p:10,d:"تقلية زيادة مقرمشة."},{n:"عدس",p:10,d:"عدس زيادة."},{n:"حمص",p:10,d:"حمص زيادة."},{n:"سلطة خضرا",p:8,d:"سلطة خضرا فريش."}]},{id:"dessert",name:"حلو + مشروبات",img:"assets/dessert.webp",alt:"رز بلبن",items:[{n:"رز بلبن عادي",p:15,d:"رز بلبن كريمي على أصوله… أحلى ختام للوجبة."},{n:"رز بلبن فرن",p:18,d:"رز بلبن فرن بوش محمّر."},{n:"رز بلبن بالمكسرات",p:18,d:"رز بلبن متزيّن بالمكسرات."},{n:"مشروبات غازية",p:17,d:"كانز مشروب غازي ساقع."}]}],Je={"offer-akil":{name:"عرض الأكيل",price:50},"offer-single":{name:"عرض السنجل",price:50},"offer-single-meat":{name:"عرض السنجل - لحمة",price:50},"offer-single-liver":{name:"عرض السنجل - كبدة",price:50},"offer-rosh":{name:"عرض الروش",price:40},"offer-vip":{name:"عرض VIP",price:160}},Ve={maasara:{name:"المعصرة",fee:10},"maasara-balad":{name:"المعصرة البلد",fee:10},hagana:{name:"الهجانة",fee:10},"arab-elnaam":{name:"عرب النعام",fee:10},"hadayek-helwan":{name:"حدائق حلوان",fee:15},"taqseem-elmoalemeen":{name:"تقسيم المعلمين",fee:15},autostrad:{name:"الأوتوستوراد",fee:15},"madinet-elzobbat":{name:"مدينة الظباط",fee:20},dawagen:{name:"الدواجن",fee:25},"torra-asment":{name:"طره الأسمنت",fee:25},"wadi-hof":{name:"وادي حوف",fee:25},kotsika:{name:"كوتسيكا",fee:30},"torra-balad":{name:"طره البلد",fee:35},"shaq-elthoaban":{name:"شق الثعبان",fee:35},"zahraa-elmaadi":{name:"زهراء المعادي",fee:40},"gameat-helwan":{name:"جامعة حلوان",fee:50},helwan:{name:"حلوان",fee:70}},x=null,S="cod",H="01150278686",u={},W=document.getElementById("menuRoot"),h=document.getElementById("catNav"),Se={};function Le(e){return e.replace(/^علبة\s+/,"")}function Z(e,t){var a=Le(e);return t==="liver"?"مكرونة بالكبدة - "+a:"مكرونة باللحمة - "+a}function Ae(e,t){return"pasta-meat|"+Z(e,t)}function Te(e,t){var a=Le(e),n=t==="liver"?"كبدة":"لحمة";return"مكرونة بالصلصة مع "+n+" — حجم "+a+"."}function Ue(e){var t=D.filter(function(n){return n.id==="pasta-meat"})[0];if(!t)return null;for(var a=0;a<t.items.length;a++)if(Z(t.items[a].n,"meat")===e||Z(t.items[a].n,"liver")===e)return t.items[a].p;return null}function je(e,t){return e+"|"+t}function m(e){return String(e).replace(/[٠-٩]/g,function(t){return"٠١٢٣٤٥٦٧٨٩".indexOf(t)}).replace(/[۰-۹]/g,function(t){return"۰۱۲۳۴۵۶۷۸۹".indexOf(t)})}function T(e){return m(e)+" جنيه"}function Ne(e){var t=(e||"").trim();W.innerHTML="";var a=!1;if(D.forEach(function(n){var r=n.items.filter(function(o){return!t||o.n.indexOf(t)!==-1||n.name.indexOf(t)!==-1});if(!r.length)return;a=!0;var i=document.createElement("section");i.className="cat",i.id="cat-"+n.id;var d=document.createElement("div");d.className="cat-head",d.innerHTML='<img src="'+n.img+'" alt="'+n.alt+'" loading="lazy" decoding="async" /><div><span class="pill">'+n.name+'</span><div class="cnt2">'+m(n.items.length)+" أصناف</div></div>",i.appendChild(d);var l=document.createElement("div");l.className="grid",r.forEach(function(o){var g=n.id==="pasta-meat",s=g?Se[o.n]||"meat":null,c=g?Ae(o.n,s):je(n.id,o.n),v=u[c]?u[c].qty:0,p=document.createElement("article");if(p.className="item",g)p.innerHTML="<h3>"+n.name+" — "+o.n+'</h3><p class="desc" data-pasta-desc="'+o.n+'">'+Te(o.n,s)+'</p><div class="offer-choice pasta-choice">'+'<span class="choice-label">اختار: لحمة ولا كبدة؟</span>'+'<div class="choice-row" role="radiogroup" aria-label="اختيار لحمة أو كبدة">'+'<button class="choice-btn'+(s==="meat"?" on":"")+'" type="button" data-pasta-choice="meat" data-pasta-for="'+o.n+'" aria-pressed="'+(s==="meat"?"true":"false")+'">لحمة</button>'+'<button class="choice-btn'+(s==="liver"?" on":"")+'" type="button" data-pasta-choice="liver" data-pasta-for="'+o.n+'" aria-pressed="'+(s==="liver"?"true":"false")+'">كبدة</button>'+'</div></div><div class="row"><span class="price">'+m(o.p)+" <small>جنيه</small></span>"+'<button class="add-btn" type="button" data-add="'+c+'">+ أضف للسلة</button>'+'<span class="qty-ctl'+(v?" show":"")+'" data-ctl="'+c+'"><button type="button" data-dec="'+c+'" aria-label="إنقاص">−</button>'+'<span class="n">'+m(v)+'</span><button type="button" data-inc="'+c+'" aria-label="زيادة">+</button>'+"</span></div>";else p.innerHTML="<h3>"+n.name+" — "+o.n+'</h3><p class="desc">'+o.d+'</p><div class="row"><span class="price">'+m(o.p)+" <small>جنيه</small></span>"+'<button class="add-btn" type="button" data-add="'+c+'">+ أضف للسلة</button>'+'<span class="qty-ctl'+(v?" show":"")+'" data-ctl="'+c+'"><button type="button" data-dec="'+c+'" aria-label="إنقاص">−</button>'+'<span class="n">'+m(v)+'</span><button type="button" data-inc="'+c+'" aria-label="زيادة">+</button>'+"</span></div>";l.appendChild(p)}),i.appendChild(l),W.appendChild(i)}),document.getElementById("noResults").style.display=a?"none":"block",window.__catObserver)W.querySelectorAll("section.cat").forEach(function(n){window.__catObserver.observe(n)})}function Ke(){h.innerHTML="",D.forEach(function(e,t){var a=document.createElement("a");if(a.href="#cat-"+e.id,a.textContent=e.name,a.dataset.cat=e.id,t===0)a.classList.add("on");h.appendChild(a)})}function Ce(e){if(!e)return;var t=h.getBoundingClientRect(),a=e.getBoundingClientRect();if(a.left>=t.left+2&&a.right<=t.right-2)return;var n=a.left+a.width/2-(t.left+t.width/2);h.scrollBy({left:n,behavior:"smooth"})}function qe(e){var t=null;h.querySelectorAll("a").forEach(function(a){var n=a.dataset.cat===e;if(a.classList.toggle("on",n),n)t=a}),Ce(t)}(function(){h.addEventListener("click",function(n){var r=n.target.closest("a[data-cat]");if(!r)return;n.preventDefault();qe(r.dataset.cat),Ce(r);var s=document.getElementById("cat-"+r.dataset.cat);if(s){try{history.replaceState(history.state,"","#cat-"+r.dataset.cat)}catch(e){}if(window.__catGlideTo)window.__catGlideTo(s);else s.scrollIntoView({block:"start"})}})})();function We(e){var t=e.split("|"),a=D.filter(function(r){return r.id===t[0]})[0],n=a.items.filter(function(r){return r.n===t[1]})[0];return{cat:a,it:n}}function N(e,t){if(t<=0)delete u[e];else if(e.indexOf("offer|")===0){var a=Je[e.split("|")[1]];if(!a)return;u[e]={catName:"العروض",name:a.name,price:a.price,qty:t}}else if(e.indexOf("pasta-meat|")===0){var n=e.split("|")[1],r=Ue(n);if(r===null)return;u[e]={catName:"مكرونة",name:n,price:r,qty:t,isPastaVariant:!0}}else{var i=We(e);u[e]={catName:i.cat.name,name:i.it.n,price:i.it.p,qty:t}}w()}function xe(){var e=0,t=0;Object.keys(u).forEach(function(r){e+=u[r].qty,t+=u[r].qty*u[r].price});var a=x?Ve[x]:null,fp=document.getElementById("fPhone"),fr=!1;try{fr=!!(fp&&fp.value&&typeof bonusState==="function"&&bonusState(fp.value).freeNext)}catch(err){fr=!1}var n=e>0&&a?(fr?0:a.fee):0;return{count:e,subtotal:t,deliveryFee:n,zoneName:a?a.name:"",zoneFee:a?a.fee:0,total:t+n,freeDelivery:fr}}function w(){var e=xe();document.getElementById("cartCount").textContent=m(e.count),document.getElementById("barTotal").textContent=T(e.total),document.getElementById("barCount").textContent=m(e.count)+(e.count===1?" صنف":" أصناف")+" في السلة",document.getElementById("cartBar").classList.toggle("show",e.count>0),document.getElementById("drawerTotal").textContent=T(e.total);var bn=document.getElementById("bonusBanner");if(bn)bn.hidden=!(e.freeDelivery&&e.count>0);var t=document.getElementById("drawerSubtotal");if(t)t.textContent=T(e.subtotal);var a=document.getElementById("drawerDelivery");if(a)a.textContent=e.zoneName?T(e.count>0?e.deliveryFee:e.zoneFee):"—";var n=document.getElementById("drawerZoneName");if(n)n.textContent=e.zoneName||"اختار المنطقة";var r=document.getElementById("zoneToggleText");if(r)r.textContent=e.zoneName||"اختار منطقة التوصيل";var i=document.getElementById("zoneToggle");if(i)i.classList.toggle("has-value",!!e.zoneName);document.querySelectorAll("[data-zone]").forEach(function(s){var c=s.getAttribute("data-zone")===x;s.classList.toggle("on",c),s.setAttribute("aria-selected",c?"true":"false")}),document.querySelectorAll("[data-payment]").forEach(function(s){var c=s.getAttribute("data-payment")===S;s.classList.toggle("on",c),s.setAttribute("aria-pressed",c?"true":"false")});var d=document.getElementById("walletBox");if(d){d.hidden=S!=="wallet"&&S!=="instapay";var wt=document.getElementById("walletTitle"),wn=document.getElementById("walletNote");if(S==="instapay"){if(wt)wt.textContent="رقم المحفظة (اتصالات كاش)";if(wn)wn.textContent="افتح تطبيق إنستاباي وحوّل إجمالي الطلب (تحويل لمحفظة) على الرقم ده، وبعد ما تبعت الطلب على واتساب ابعت سكرين شوت التحويل على الواتساب عشان نأكّد طلبك."}else{if(wt)wt.textContent="رقم المحفظة";if(wn)wn.textContent="حوّل إجمالي الطلب على رقم المحفظة ده، وبعد ما تبعت الطلب على واتساب ابعت سكرين شوت التحويل على الواتساب عشان نأكّد طلبك."}}var l=document.getElementById("drawerSub");if(l)l.textContent=e.count>0?m(e.count)+(e.count===1?" صنف":" أصناف")+" في السلة — راجعها وعدّلها، وبياناتك تحت":"راجع أصنافك وعدّلها، وبعدين كمّل بياناتك تحت";var o=document.getElementById("scrollHint");if(o)o.style.display=e.count>0?"block":"none";var g=document.getElementById("cartForm");if(g)g.style.display=e.count>0?"block":"none";document.querySelectorAll("[data-ctl]").forEach(function(s){var c=s.getAttribute("data-ctl"),v=u[c]?u[c].qty:0;s.classList.toggle("show",v>0),s.querySelector(".n").textContent=m(v);var p=s.parentElement.querySelector("[data-add]");if(p)p.style.display=v>0?"none":"inline-flex"}),Ye()}function Ye(){var e=document.getElementById("cartBody"),t=Object.keys(u);if(!t.length){e.innerHTML='<div class="cart-empty">السلة فاضية.<br />اختار أصنافك من المنيو وارجع هنا لإتمام الطلب.</div>';return}e.innerHTML="",t.forEach(function(a){var n=u[a],r=n.catName==="العروض"||n.isPastaVariant?n.name:n.catName+" — "+n.name,i=document.createElement("div");i.className="cline",i.innerHTML='<div class="nm"><b>'+r+"</b><span>"+m(n.price)+" جنيه</span></div>"+'<span class="qty-ctl"><button type="button" data-dec="'+a+'" aria-label="إنقاص">−</button><span class="n">'+m(n.qty)+'</span><button type="button" data-inc="'+a+'" aria-label="زيادة">+</button></span>'+'<span class="lt">'+m(n.price*n.qty)+" جنيه</span>",e.appendChild(i)})}var ke;function b(e){var t=document.getElementById("toast");t.textContent=e,t.classList.add("show"),clearTimeout(ke),ke=setTimeout(function(){t.classList.remove("show")},1600)}document.addEventListener("click",function(e){var t=e.target.closest("[data-payment]");if(t){S=t.getAttribute("data-payment"),w();return}if(e.target.closest("#zoneToggle")){var a=document.getElementById("zoneSelect"),n=document.getElementById("zoneList"),r=document.getElementById("zoneToggle");if(a&&n&&r){var i=n.hidden;n.hidden=!i,a.classList.toggle("open",i),r.setAttribute("aria-expanded",i?"true":"false")}return}var d=e.target.closest("[data-zone]");if(d){x=d.getAttribute("data-zone"),w();var l=document.getElementById("zoneSelect"),o=document.getElementById("zoneList"),g=document.getElementById("zoneToggle");if(o)o.hidden=!0;if(l)l.classList.remove("open");if(g)g.setAttribute("aria-expanded","false");return}var s=e.target.closest("[data-pasta-choice]");if(s){var c=s.getAttribute("data-pasta-choice"),v=s.getAttribute("data-pasta-for");Se[v]=c;var p=s.closest(".item");if(p){p.querySelectorAll("[data-pasta-choice]").forEach(function(k){var A=k.getAttribute("data-pasta-choice")===c;k.classList.toggle("on",A),k.setAttribute("aria-pressed",A?"true":"false")});var me=p.querySelector("[data-pasta-desc]");if(me)me.textContent=Te(v,c);var z=Ae(v,c),fe=p.querySelector("[data-add]");if(fe)fe.setAttribute("data-add",z);var _=p.querySelector("[data-ctl]");if(_){_.setAttribute("data-ctl",z);var ve=_.querySelector("[data-dec]"),ge=_.querySelector("[data-inc]");if(ve)ve.setAttribute("data-dec",z);if(ge)ge.setAttribute("data-inc",z)}}w();return}var ye=e.target.closest("[data-single-choice]");if(ye){var J=ye.getAttribute("data-single-choice");document.querySelectorAll("[data-single-choice]").forEach(function(k){var A=k.getAttribute("data-single-choice")===J;k.classList.toggle("on",A),k.setAttribute("aria-pressed",A?"true":"false")});var pe=document.getElementById("singleOrderBtn");if(pe)pe.setAttribute("data-offer",J);var he=document.getElementById("singleDesc");if(he)he.textContent=J==="offer-single-liver"?"طاجن كبدة + توست + طماطم متبله":"طاجن لحمة + توست + طماطم متبله";return}var Ee=e.target.closest("[data-offer]");if(Ee){if(!oe()){Pd={type:"offer",key:"offer|"+Ee.getAttribute("data-offer")};st();return}var V="offer|"+Ee.getAttribute("data-offer");N(V,(u[V]?u[V].qty:0)+1),b("اتضاف العرض للسلة ✓");return}var be=e.target.closest("[data-add]"),Be=e.target.closest("[data-inc]"),Ie=e.target.closest("[data-dec]");if(be){if(!oe()){Pd={type:"add",key:be.getAttribute("data-add")};st();return}var U=be.getAttribute("data-add");N(U,(u[U]?u[U].qty:0)+1),b("اتضاف للسلة ✓")}else if(Be){var j=Be.getAttribute("data-inc");if(!oe()&&!Be.closest("#drawer")){Pd={type:"add",key:j};st();return}N(j,(u[j]?u[j].qty:0)+1)}else if(Ie){var K=Ie.getAttribute("data-dec");N(K,(u[K]?u[K].qty:0)-1)}});function te(){var e=document.getElementById("drawer");if(e.classList.add("open"),e.setAttribute("aria-hidden","false"),"inert"in e)e.inert=!1;document.getElementById("overlay").classList.add("open"),document.body.style.overflow="hidden";var t=document.getElementById("drawerScroll");if(t)t.scrollTop=0;le(),w()}function ae(){var e=document.getElementById("drawer");if(e.classList.remove("open"),e.setAttribute("aria-hidden","true"),"inert"in e)e.inert=!0;document.getElementById("overlay").classList.remove("open"),document.body.style.overflow=""}document.getElementById("cartBtnTop").addEventListener("click",te);document.getElementById("openCart2").addEventListener("click",te);document.getElementById("closeCart").addEventListener("click",ae);document.getElementById("overlay").addEventListener("click",ae);document.getElementById("search").addEventListener("input",function(e){Ne(e.target.value),w()});document.getElementById("copyWallet").addEventListener("click",function(){function e(){b("اتنسخ رقم المحفظة ✓")}function t(){var a=document.createElement("textarea");a.value=H,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();try{document.execCommand("copy"),e()}catch(n){b("انسخ الرقم: "+H)}document.body.removeChild(a)}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(H).then(e).catch(t);else t()});document.getElementById("sendWa").addEventListener("click",function(){var e=xe();if(!e.count){b("السلة فاضية… اختار صنف الأول");return}if(!oe()){Pd={type:"checkout"};ae();st();return}var t=document.getElementById("fName").value.trim(),a=Re(document.getElementById("fPhone").value),n=document.getElementById("fAddr").value.trim(),r=document.getElementById("fNotes").value.trim();if(!t||!a||!n){b("كمّل الاسم والموبايل والعنوان الأول");return}if(!isValidEgPhone(a)){b("رقم الموبايل غير صحيح — لازم يكون 11 رقم ويبدأ بـ 01");showPhoneError("fPhone","fPhoneError");var fp=document.getElementById("fPhone");if(fp){fp.value=a;fp.focus();fp.scrollIntoView({block:"center",behavior:"smooth"})}return}hidePhoneError("fPhone","fPhoneError");document.getElementById("fPhone").value=a;if(!x){b("اختار منطقة التوصيل الأول");var i=document.getElementById("zoneSelect"),d=document.getElementById("zoneList"),l=document.getElementById("zoneToggle");if(d)d.hidden=!1;if(i)i.classList.add("open"),i.scrollIntoView({block:"center",behavior:"smooth"});if(l)l.setAttribute("aria-expanded","true");return}var o=["الموبايل: "+a];if(o.push("——————————"),Object.keys(u).forEach(function(s){var c=u[s],v=c.catName==="العروض"||c.isPastaVariant?c.name:c.catName+" — "+c.name;o.push("• "+v+" × "+m(c.qty)+" = "+m(c.price*c.qty)+" جنيه")}),o.push("——————————"),o.push("الاسم: "+t),o.push("منطقة التوصيل: "+e.zoneName),o.push("العنوان: "+n),e.freeDelivery&&o.push("التوصيل: مجاني"),o.push("الإجمالي: "+m(e.total)+" جنيه"),o.push("——————————"),o.push("*طريقة الدفع: "+(S==="wallet"?"الدفع بمحفظة كاش":S==="instapay"?"إنستاباي":"الدفع عند الاستلام")+"*"+(S==="wallet"||S==="instapay"?" \uD83D\uDD25":"")),o.push("——————————"),S==="wallet"||S==="instapay")o.push("رقم المحفظة: "+H),o.push("هبعت سكرين شوت التحويل على الواتساب");if(r)o.push("ملاحظات: "+r);Q=Object.keys(u).map(function(s){var c=u[s],v=c.catName==="العروض"||c.isPastaVariant?c.name:c.catName+" — "+c.name;return{k:s,label:v,qty:c.qty,price:c.price,lineTotal:c.price*c.qty}});try{dt(t,a,Q,e.total,e.zoneName,S==="wallet"?"الدفع بمحفظة كاش":S==="instapay"?"إنستاباي":"الدفع عند الاستلام")}catch(s){}var g="https://wa.me/201150278686?text="+encodeURIComponent(m(o.join(`
`)));window.open(g,"_blank"),u={},w(),ae(),ct()});var Ze=[180000,240000,600000],Ge=[300000,300000,900000],Oe=["تم الاستلام","بيتجهز","في الطريق","وصل"],G=["وصلنا طلبك","طلبك بيتجهّز دلوقتي على النار","المندوب اتحرّك وطلبك في الطريق ليك","طلبك وصل… بالهنا والشفا!"],f=[],Y=0,E=null,q=0,I=0,V=0,Q=[],Me=16,Qe=80,B={count:Me,sum:Qe};try{if(y=JSON.parse(localStorage.getItem("afandina_rating")||"null"),y&&typeof y.count==="number"&&typeof y.sum==="number"&&y.count>=Me&&y.sum>=y.count&&y.sum<=y.count*5){if(B.count=y.count,B.sum=y.sum,typeof y.userRating==="number"&&y.userRating>=1&&y.userRating<=5)I=y.userRating,q=I}}catch(e){}var y;function ze(){var e=document.getElementById("heroRatingAvg"),t=document.getElementById("heroRatingCount");if(e)e.textContent=(B.sum/B.count).toFixed(1);if(t)t.textContent=String(B.count)}function Xe(){try{var e=JSON.parse(localStorage.getItem("afandina_rating")||"{}")||{};e.count=B.count,e.sum=B.sum,e.userRating=I,localStorage.setItem("afandina_rating",JSON.stringify(e))}catch(t){}}ze();var FB="https://koshari-afandina-default-rtdb.europe-west1.firebasedatabase.app/ratings.json";function fbValid(v){return!!v&&typeof v.count==="number"&&typeof v.sum==="number"&&isFinite(v.count)&&isFinite(v.sum)&&v.count>=1&&v.sum>=v.count&&v.sum<=v.count*5}function fbLoad(){if(typeof fetch!=="function")return;fetch(FB).then(function(r){return r.ok?r.json():null}).then(function(v){if(fbValid(v)&&(v.count!==B.count||v.sum!==B.sum)){B.count=v.count;B.sum=v.sum;Xe();ze()}}).catch(function(){})}function fbRate(prev,next,fallback){if(typeof fetch!=="function")return;fetch(FB).then(function(r){return r.ok?r.json():null}).then(function(v){var base=fbValid(v)?{count:v.count,sum:v.sum}:fallback;var nc=prev?base.count:base.count+1;var ns=prev?base.sum+(next-prev):base.sum+next;return fetch(FB,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({count:nc,sum:ns})}).then(function(r2){if(r2&&r2.ok&&(nc!==B.count||ns!==B.sum)){B.count=nc;B.sum=ns;Xe();ze()}})}).catch(function(){})}fbLoad();var RS=!1;function commitRate(i){var ob={count:B.count,sum:B.sum};B.count+=1,B.sum+=i,I=i,q=i,Xe(),ze(),fbRate(0,i,ob)}function _e(e){if(!e)return;var t=V||0;e.querySelectorAll(".track-stars [data-star]").forEach(function(r){var i=parseInt(r.getAttribute("data-star"),10)||0;r.classList.toggle("on",t>0&&i<=t),r.disabled=!1});var a=e.querySelector(".track-rating-thanks"),n=e.querySelector(".track-rating-low"),s=e.querySelector(".track-rating-submit");if(RS&&t>=1){if(a)a.hidden=!1;if(n)n.hidden=!0;if(s)s.hidden=!0}else if(t>=1&&t<=3){if(a)a.hidden=!0;if(n)n.hidden=!1;if(s)s.hidden=!0}else if(t>=4){if(n)n.hidden=!0;if(a)a.hidden=!0;if(s)s.hidden=!1}else{if(a)a.hidden=!0;if(n)n.hidden=!0;if(s)s.hidden=!0}}function $e(){f.forEach(function(e){_e(e.card)})}var X=null;function et(e,t){if(e.notified[t])return;e.notified[t]=!0;var a=Oe[t],n=t===2,r=document.getElementById("stageNotify");if(r){document.getElementById("stageNotifyText").textContent=n?"أفندينا جاااااااي":a;var i=n?"طلبك في الطريق ليك دلوقتي":G[t];document.getElementById("stageNotifySub").textContent=(f.length>1?"طلب "+m(e.num)+": ":"")+i,r.classList.toggle("onway",n),r.hidden=!1,r.classList.remove("show"),r.offsetWidth,r.classList.add("show"),clearTimeout(X),X=setTimeout(function(){r.classList.remove("show"),setTimeout(function(){r.hidden=!0},350)},n?6000:4500)}if(n&&navigator.vibrate)try{navigator.vibrate([180,80,180,80,380])}catch(d){}if("Notification"in window&&Notification.permission==="granted")try{new Notification(n?"في الطريق — كشري أفندينا":a+" — كشري أفندينا",{body:n?"أفندينا جاااااااي":G[t],tag:"afandina-track-"+e.id+"-stage-"+t})}catch(d){}}function tt(){if(!("Notification"in window))return;if(Notification.permission!=="default")return;try{var e=Notification.requestPermission();if(e&&e.catch)e.catch(function(){})}catch(t){}}document.getElementById("stageNotify").addEventListener("click",function(){var e=document.getElementById("stageNotify");clearTimeout(X),e.classList.remove("show"),setTimeout(function(){e.hidden=!0},350)});function at(e){var t=e.card.querySelector(".track-order"),a=e.card.querySelector(".track-order-list");if(!t||!a)return;if(!e.items.length){t.hidden=!0,a.innerHTML="";return}a.innerHTML="",e.items.forEach(function(n){var r=document.createElement("li");r.className="track-order-item",r.innerHTML='<span class="toi-name">'+n.label+' <span class="toi-qty">× '+m(n.qty)+'</span></span><span class="toi-price">'+m(n.lineTotal)+" <small>جنيه</small></span>",a.appendChild(r)}),t.hidden=!1}function nt(e,t){if(e.card.querySelector(".track-status-text").textContent=G[t],e.card.querySelectorAll(".track-steps .tstep").forEach(function(a,n){a.classList.toggle("done",n<t||t===3&&n===3),a.classList.toggle("active",n===t&&t!==3)}),t===3)e.card.querySelector(".track-again-btn").textContent="تمام";F(),et(e,t)}function rt(e){var t=Date.now()-e.start;if(t<0)t=0;var a=Math.min(1,t/e.totalMs);e.card.querySelector(".track-fill").style.width=a*100+"%",e.card.querySelector(".track-bike").style.left=84-a*62+"%";var n;if(t>=e.totalMs)n=3;else if(t>=e.durations[0]+e.durations[1])n=2;else if(t>=e.durations[0])n=1;else n=0;if(n!==e.stage)e.stage=n,nt(e,n);if(a>=1)e.arrived=!0}var C=!1;function it(){var e=f.filter(function(t){return!t.arrived});if(e.length)return e[e.length-1];return f.length?f[f.length-1]:null}function F(){try{var __all={};try{var __old=JSON.parse(localStorage.getItem("afandina_tracks_by_phone")||"null");if(__old&&typeof __old==="object"&&!Array.isArray(__old))__all=__old;}catch(__e){}var __seen={};f.forEach(function(o){__seen[o.phone||""]=1});try{var __acc=oe();if(__acc&&__acc.phone)__seen[Re(__acc.phone)]=1;}catch(__e){}Object.keys(__seen).forEach(function(p){__all[p]=[]});f.forEach(function(o){var p=o.phone||"";(__all[p]=__all[p]||[]).push({id:o.id,num:o.num,start:o.start,durations:o.durations,totalMs:o.totalMs,stage:o.stage,arrived:!!o.arrived,items:o.items,notified:o.notified,phone:p})});Object.keys(__all).forEach(function(p){__all[p]=(__all[p]||[]).filter(function(s){return s&&typeof s.start==="number"&&typeof s.totalMs==="number"&&Date.now()-s.start<s.totalMs});if(!__all[p].length)delete __all[p]});localStorage.setItem("afandina_tracks_by_phone",JSON.stringify(__all))}catch(e){}var b=document.getElementById("trackHeadBtn");if(b){b.hidden=f.length===0;var c=document.getElementById("trackHeadCount");if(c){c.textContent=m(f.length),c.hidden=f.length<2}}document.querySelectorAll(".acct-order-status[data-tid]").forEach(function(el){var o=f.filter(function(v){return v.id===parseInt(el.getAttribute("data-tid"),10)})[0];if(!o)return;var s=o.stage<0?0:o.stage,t=el.querySelector(".aos-text");if(t)t.textContent="حالة الطلب: "+Oe[s];el.classList.toggle("arrived",!!o.arrived);var tb=el.querySelector(".acct-track-btn");if(tb&&o.arrived)tb.remove()})}function O(e){C=!!e;var t=document.getElementById("trackBarBody"),a=document.getElementById("trackBarHead"),n=document.getElementById("trackBar");if(t)t.hidden=!C;if(a)a.setAttribute("aria-expanded",C?"true":"false");if(n)n.classList.toggle("open",C)}function ne(e){f.forEach(function(t){if(t.card)e.appendChild(t.card)})}function M(){if(!f.length)return;if(f.forEach(rt),F(),f.every(function(e){return e.arrived})){if(E)clearInterval(E),E=null}}function re(){if(E)return;if(f.some(function(e){return!e.arrived}))E=setInterval(M,500)}function ie(){if(!f.length)return;M(),re()}document.addEventListener("visibilitychange",function(){if(!document.hidden)ie()});window.addEventListener("focus",ie);window.addEventListener("pageshow",ie);var L=!1;function He(){if(L)return;try{history.pushState({afandinaTracking:!0},""),L=!0}catch(e){}}function ce(){return f.some(function(e){return!e.arrived})}window.addEventListener("popstate",function(){if(location.hash&&location.hash.length>1&&document.getElementById(location.hash.slice(1)))return;if(!f.length)return;if(ce())L=!1,He(),ot(),M();else L=!1,Pe()});function stampTrack(n){try{var a=oe();if(!a||!a.phone)return;var all=de(),r=Array.isArray(all[a.phone])?all[a.phone]:[];if(r.length&&!r[0].trackId&&Date.now()-(r[0].ts||0)<180000){r[0].trackId=n.id;all[a.phone]=r;localStorage.setItem(Fe,JSON.stringify(all))}}catch(e){}}function ct(){var e=new Date().getHours(),t=e>=17&&e<21,a=(t?Ge:Ze).slice();Y+=1;var n={id:Y,num:Y,start:Date.now(),durations:a,totalMs:a[0]+a[1]+a[2],stage:-1,arrived:!1,items:Q.slice(),notified:{},card:null,phone:Re((oe()||{}).phone||"")},r=document.getElementById("trackStack"),i=document.getElementById("trackCardTemplate"),d=i.content.firstElementChild.cloneNode(!0);d.setAttribute("data-order-id",String(n.id)),d.querySelector(".track-order-num").textContent="طلب "+m(n.num),r.appendChild(d),n.card=d,f.push(n),ne(r),q=I||0,V=0,RS=!1,at(n),_e(d);var l=d.querySelector(".track-rating-reason");if(l)l.value="";if(tt(),E)clearInterval(E),E=null;M(),re(),O(!1),stampTrack(n);var o=document.getElementById("trackOverlay");o.hidden=!1,document.body.style.overflow="hidden",o.scrollTop=o.scrollHeight,L=!1,He()}function we(){var e=document.getElementById("trackOverlay");if(!e.hidden)ne(document.getElementById("trackPark")),e.hidden=!0,document.body.style.overflow="";O(!1),F()}function ot(e){var t=document.getElementById("trackOverlay");t.hidden=!1;document.body.style.overflow="hidden";requestAnimationFrame(function(){ne(document.getElementById("trackStack"));O(!1);M();if(e){var n=f.filter(function(r){return r.id===e})[0];if(n)t.scrollTop=Math.max(0,n.card.offsetTop-32)}})}function ee(e){var t=-1;if(f.forEach(function(n,r){if(n.id===e)t=r}),t===-1)return;var a=f[t];if(a.card)a.card.remove();if(f.splice(t,1),!f.length){if(E)clearInterval(E),E=null;L=!1,O(!1),document.getElementById("trackOverlay").hidden=!0,document.body.style.overflow="",F()}else F(),M(),re()}function Pe(){while(f.length)ee(f[0].id)}function De(e){var t=e.target.closest(".track-card");if(!t)return;var a=parseInt(t.getAttribute("data-order-id"),10)||0,n=f.filter(function(v){return v.id===a})[0];if(!n)return;if(e.target.closest(".track-close")){if(n.arrived)ee(a);else we();return}if(e.target.closest(".track-again-btn")){if(n.arrived){ee(a);return}we();return}var r=e.target.closest(".track-stars [data-star]");if(r){var i=parseInt(r.getAttribute("data-star"),10)||0;if(!i)return;V=i,RS=!1,$e();return}if(e.target.closest(".track-rating-submit")){if(V>=1)commitRate(V);RS=!0,$e();return}if(e.target.closest(".track-rating-send")){var l=t.querySelector(".track-rating-reason"),o=l?l.value.trim():"";try{var g=JSON.parse(localStorage.getItem("afandina_rating")||"{}")||{};g.lastReason=o,localStorage.setItem("afandina_rating",JSON.stringify(g))}catch(v){}if(V>=1)commitRate(V);RS=!0;var s=t.querySelector(".track-rating-low");if(s)s.hidden=!0;var c=t.querySelector(".track-rating-thanks");if(c)c.hidden=!1;var sb=t.querySelector(".track-rating-submit");if(sb)sb.hidden=!0;return}}document.getElementById("trackStack").addEventListener("click",De);document.getElementById("trackHeadBtn").addEventListener("click",function(){ot()});document.getElementById("trackPageBack").addEventListener("click",function(){we()});(function(){try{var __cur="";try{var __a=JSON.parse(localStorage.getItem("afandina_account")||"null");if(__a&&__a.phone){__cur=String(__a.phone).replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c)}).replace(/[\s\-()]+/g,"");if(__cur.indexOf("+20")===0)__cur="0"+__cur.slice(3);else if(__cur.indexOf("0020")===0)__cur="0"+__cur.slice(4);else if(__cur.indexOf("20")===0&&__cur.length===12)__cur="0"+__cur.slice(2);}}catch(__e){}var __map={};try{var __mv=JSON.parse(localStorage.getItem("afandina_tracks_by_phone")||"null");if(__mv&&typeof __mv==="object"&&!Array.isArray(__mv))__map=__mv;}catch(__e){}try{var __leg=JSON.parse(localStorage.getItem("afandina_active_track")||"null");if(Array.isArray(__leg)&&__leg.length){var __orders={};try{__orders=JSON.parse(localStorage.getItem("afandina_orders")||"{}")||{};}catch(__e){}var __phones=Object.keys(__orders);__leg.forEach(function(s){if(!s||typeof s!=="object")return;var owner=s.phone||"";if(!owner){__phones.forEach(function(p){var arr=__orders[p];if(Array.isArray(arr))arr.forEach(function(o){if(o&&o.trackId===s.id)owner=p;});});}if(!owner&&__phones.length===1)owner=__phones[0];if(!owner)owner="__orphan";s.phone=owner;(__map[owner]=__map[owner]||[]).push(s);});localStorage.removeItem("afandina_active_track");localStorage.setItem("afandina_tracks_by_phone",JSON.stringify(__map));}}catch(__e){}var sv=Array.isArray(__map[__cur])?__map[__cur]:[];if(!sv.length)return;var now=Date.now(),tpl=document.getElementById("trackCardTemplate"),park=document.getElementById("trackPark");if(!tpl||!park)return;sv.forEach(function(s){if(!s||typeof s.start!=="number"||!Array.isArray(s.durations)||s.durations.length<3)return;var tot=s.durations[0]+s.durations[1]+s.durations[2];if(now-s.start>=tot)return;var n={id:s.id||0,num:s.num||s.id||0,start:s.start,durations:s.durations,totalMs:tot,stage:-1,arrived:!1,items:Array.isArray(s.items)?s.items:[],notified:s.notified||{},card:null,phone:__cur};var d=tpl.content.firstElementChild.cloneNode(!0);d.setAttribute("data-order-id",String(n.id));var numEl=d.querySelector(".track-order-num");if(numEl)numEl.textContent="طلب "+m(n.num);park.appendChild(d);n.card=d;f.push(n);if(n.id>Y)Y=n.id;at(n);_e(d)});if(f.length){M();re();F()}}catch(e){}})();document.getElementById("trackOverlay").addEventListener("click",function(e){if(e.target!==this)return;if(f.length&&!ce())Pe()});document.addEventListener("keydown",function(e){if(e.key!=="Escape"&&e.key!=="Esc")return;var t=document.getElementById("trackOverlay");if(t&&!t.hidden&&ce())e.preventDefault()});var R="afandina_account",Fe="afandina_orders",Pd=null;function Re(e){var t=m(String(e||"")).replace(/[\s\-()]+/g,"");if(t.indexOf("+20")===0)t="0"+t.slice(3);else if(t.indexOf("0020")===0)t="0"+t.slice(4);else if(t.indexOf("20")===0&&t.length===12)t="0"+t.slice(2);return t}function isValidEgPhone(e){return /^01[0-9]{9}$/.test(e)}function showPhoneError(a,n){var r=document.getElementById(a),i=document.getElementById(n);if(r){r.classList.add("input-invalid");r.setAttribute("aria-invalid","true")}if(i)i.hidden=!1}function hidePhoneError(a,n){var r=document.getElementById(a),i=document.getElementById(n);if(r){r.classList.remove("input-invalid");r.removeAttribute("aria-invalid")}if(i)i.hidden=!0}["fPhone","acctPhone"].forEach(function(pid){var pel=document.getElementById(pid);if(!pel)return;pel.addEventListener("input",function(){hidePhoneError(pid,pid==="fPhone"?"fPhoneError":"acctPhoneError");if(pid==="fPhone")w()})});function oe(){try{var e=JSON.parse(localStorage.getItem(R)||"null");if(e&&e.name&&e.phone&&isValidEgPhone(Re(e.phone)))return e}catch(t){}return null}function de(){try{var e=JSON.parse(localStorage.getItem(Fe)||"{}");if(e&&typeof e==="object")return e}catch(t){}return{}}var Be="afandina_bonus";function bonusMap(){try{var e=JSON.parse(localStorage.getItem(Be)||"{}");if(e&&typeof e==="object")return e}catch(t){}return{}}function bonusCount(e){var t=Re(e),fc=window.__fbCounts;if(fc&&typeof fc[t]==="number"&&fc[t]>=0)return Math.floor(fc[t]);var a=bonusMap();if(typeof a[t]==="number"&&a[t]>=0)return Math.floor(a[t]);var n=de()[t];return Array.isArray(n)?n.length:0}function bonusState(e){var t=bonusCount(e),a=t%6;return{count:t,freeNext:a===5,remaining:a===5?0:5-a}}function bonusBump(e){var t=Re(e);if(!t)return;var a=bonusMap();a[t]=bonusCount(t)+1;try{localStorage.setItem(Be,JSON.stringify(a))}catch(n){}}function dt(e,t,a,n,z,p){var r=Re(t);if(!r||!a.length)return;bonusBump(r);var now=Date.now(),i=de(),d=Array.isArray(i[r])?i[r]:[];if(d.unshift({ts:now,total:n,items:a.map(function(l){return{k:l.k,label:l.label,qty:l.qty,price:l.price}})}),d.length>20)d=d.slice(0,20);i[r]=d;try{localStorage.setItem(Fe,JSON.stringify(i)),localStorage.setItem(R,JSON.stringify({name:e,phone:r}))}catch(l){}le();try{fbSaveOrder(r,a,n,z,p,now)}catch(_){}}function le(){var e=oe();if(!e)return;var t=document.getElementById("fName"),a=document.getElementById("fPhone");if(t&&!t.value)t.value=e.name;if(a&&!a.value)a.value=e.phone}function lt(e){var t=new Date(e);var h=t.getHours(),mi=t.getMinutes(),ap=h>=12?"م":"ص";h=h%12;if(h===0)h=12;var ms=mi<10?"0"+mi:""+mi;return m(t.getDate())+"/"+m(t.getMonth()+1)+"/"+m(t.getFullYear())+" · "+m(h)+":"+m(ms)+" "+ap}function se(){var e=oe(),t=document.getElementById("acctLogin"),a=document.getElementById("acctHome");if(!e){t.hidden=!1,a.hidden=!0;return}t.hidden=!0,a.hidden=!1,document.getElementById("acctHello").textContent="أهلاً يا "+e.name;try{fbSyncOrders(e.phone)}catch(_){}var bs=bonusState(e.phone),bb=document.getElementById("acctBonus");if(bb){if(bs.freeNext)bb.innerHTML='<span class="bonus-free">الأوردر الجاي توصيله مجاني!</span> اطلب دلوقتي والتوصيل علينا — ده بونص الأوردر السادس.';else bb.innerHTML="بونص التوصيل المجاني: باقي لك <b>"+m(bs.remaining)+"</b> "+(bs.remaining===1?"أوردر":bs.remaining===2?"أوردرين":"أوردرات")+" على التوصيل المجاني"};var n=document.getElementById("acctOrders"),r=de()[e.phone]||[];if(n.innerHTML="",!r.length){n.innerHTML='<p class="acct-empty">لسه معندكش طلبات سابقة… أول طلب تعمله من المنيو هيظهر هنا على طول.</p>';return}r.forEach(function(i,d){var l=document.createElement("div");l.className="acct-order";var o=i.items.map(function(g){return g.label+" × "+m(g.qty)}).join("، ");var sh="";if(i.trackId){var lo=f.filter(function(v){return v.id===i.trackId})[0];if(lo){var sg=lo.stage<0?0:lo.stage;sh='<div class="acct-order-status'+(lo.arrived?" arrived":"")+'" data-tid="'+i.trackId+'"><span class="aos-dot"></span><span class="aos-text">حالة الطلب: '+Oe[sg]+"</span>"+(lo.arrived?"":'<button class="acct-track-btn" type="button" data-track="'+i.trackId+'">تتبع الطلب</button>')+"</div>"}}l.innerHTML=sh+'<div class="acct-order-head"><span>طلب '+lt(i.ts)+"</span><span>"+T(i.total)+'</span></div><p class="acct-order-items"></p><button class="btn btn-gold" type="button" data-reorder="'+d+'">اطلب تاني</button>',l.querySelector(".acct-order-items").textContent=o,n.appendChild(l)})}function st(){se(),document.getElementById("acctOverlay").hidden=!1,document.body.style.overflow="hidden"}function ue(){Pd=null;document.getElementById("acctOverlay").hidden=!0,document.body.style.overflow=""}document.getElementById("acctOpen").addEventListener("click",st);document.getElementById("acctClose").addEventListener("click",ue);document.getElementById("acctOverlay").addEventListener("click",function(e){if(e.target===this)ue()});document.getElementById("acctLoginBtn").addEventListener("click",function(){var e=document.getElementById("acctName").value.trim(),t=Re(document.getElementById("acctPhone").value);if(!e||!t){b("اكتب الاسم ورقم التليفون الأول");return}if(!isValidEgPhone(t)){b("رقم التليفون غير صحيح — لازم يكون 11 رقم ويبدأ بـ 01");showPhoneError("acctPhone","acctPhoneError");var ap=document.getElementById("acctPhone");if(ap){ap.value=t;ap.focus()}return}hidePhoneError("acctPhone","acctPhoneError");document.getElementById("acctPhone").value=t;try{localStorage.setItem(R,JSON.stringify({name:e,phone:t}))}catch(a){}try{fbReg(e,t)}catch(_){}le(),se();var p=Pd;Pd=null;if(p&&(p.type==="add"||p.type==="offer")){N(p.key,(u[p.key]?u[p.key].qty:0)+1);ue();b(p.type==="offer"?"اتضاف العرض للسلة ✓":"اتضاف للسلة ✓")}else if(p&&p.type==="checkout"){ue();te();b("أهلاً بيك يا "+e)}else b("أهلاً بيك يا "+e)});document.getElementById("acctLogout").addEventListener("click",function(){try{localStorage.removeItem(R)}catch(e){}var an=document.getElementById("acctName"),ap2=document.getElementById("acctPhone");if(an)an.value="";if(ap2)ap2.value="";hidePhoneError("acctPhone","acctPhoneError");se();if(an)an.focus()});document.getElementById("acctOrders").addEventListener("click",function(e){var t=e.target.closest("[data-reorder]");if(!t)return;var a=oe();if(!a)return;var n=de()[a.phone]||[],r=n[parseInt(t.getAttribute("data-reorder"),10)];if(!r)return;r.items.forEach(function(i){if(i.k)N(i.k,(u[i.k]?u[i.k].qty:0)+(i.qty||1))}),ue(),b("اتضاف طلبك السابق للسلة ✓"),te()});document.getElementById("acctOrders").addEventListener("click",function(e){var t=e.target.closest("[data-track]");if(!t)return;var id=parseInt(t.getAttribute("data-track"),10)||0;if(id)ue(),ot(id)});le();var ut=new IntersectionObserver(function(e){e.forEach(function(t){if(t.isIntersecting&&!window.__catGlide)qe(t.target.id.replace("cat-",""))})},{rootMargin:"-40% 0px -55% 0px"});window.__catObserver=ut;Ke();Ne("");w();
;
(function(){
  var ACCT_KEY="afandina_account";
  function normPhone(p){return String(p||"").replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c);}).replace(/[\s\-()]+/g,"");}
  function getAccount(){try{var a=JSON.parse(localStorage.getItem(ACCT_KEY)||"null");if(a&&a.name&&/^01\d{9}$/.test(normPhone(a.phone)))return a;}catch(e){}return null;}
  function collapseOrders(){var w=document.getElementById("acctOrdersWrap"),t=document.getElementById("acctOrdersToggle");if(w)w.hidden=true;if(t){t.setAttribute("aria-expanded","false");t.classList.remove("open");}}
  function syncHero(){
    var acct=getAccount();
    var openBtn=document.getElementById("acctOpen");
    var heroUser=document.getElementById("heroUser");
    if(!openBtn||!heroUser)return;
    if(acct){
      openBtn.style.display="none";
      heroUser.hidden=false;
      var name=String(acct.name).trim();
      var nameEl=document.getElementById("heroAvatarName");
      if(nameEl)nameEl.textContent=name;
    }else{
      openBtn.style.display="";
      heroUser.hidden=true;
    }
  }
  var avatarBtn=document.getElementById("heroAvatarBtn");
  if(avatarBtn)avatarBtn.addEventListener("click",function(){collapseOrders();var b=document.getElementById("acctOpen");if(b)b.click();});
  var toggle=document.getElementById("acctOrdersToggle");
  if(toggle)toggle.addEventListener("click",function(){var w=document.getElementById("acctOrdersWrap");if(!w)return;var willShow=w.hidden;w.hidden=!willShow;toggle.setAttribute("aria-expanded",willShow?"true":"false");toggle.classList.toggle("open",willShow);});
  var loginBtn=document.getElementById("acctLoginBtn");
  if(loginBtn)loginBtn.addEventListener("click",function(){setTimeout(function(){syncHero();collapseOrders();},60);});
  var logoutBtn=document.getElementById("acctLogout");
  if(logoutBtn)logoutBtn.addEventListener("click",function(){setTimeout(function(){syncHero();collapseOrders();},60);});
  var overlay=document.getElementById("acctOverlay");
  if(overlay&&window.MutationObserver){new MutationObserver(function(){if(!overlay.hidden)collapseOrders();}).observe(overlay,{attributes:true,attributeFilter:["hidden"]});}
  var ordersEl=document.getElementById("acctOrders");
  if(ordersEl&&window.MutationObserver){new MutationObserver(function(){collapseOrders();}).observe(ordersEl,{childList:true});}
  window.addEventListener("storage",function(e){if(e.key===ACCT_KEY)syncHero();});
  syncHero();
})();
;
/* عدّاد المشتركين على الموقع: بيقرأ قيمة عدّاد مخصصة (accountsCount) من قاعدة Firebase المشتركة — رقم واحد مجمّع
   بيتزوّد مع كل تسجيل حساب جديد، من غير ما الصفحة تنزّل أو تقرأ أي بيانات حسابات أو عملاء. الأرقام إنجليزية.
   لو القيمة مش متاحة (القاعدة لسه ما اتظبطتش أو مفيش نت)، يتعرض العدد المحفوظ محلياً كبديل من غير ما يتعطل السايت. */
(function(){
  var el=document.getElementById("subsCount");
  if(!el)return;
  var KEY="afandina_subs_count",PKEY="afandina_subs_phone",ACCT="afandina_account";
  var FB_URL="https://koshari-afandina-default-rtdb.europe-west1.firebasedatabase.app/accountsCount.json";
  var cached=null;
  function show(n){el.textContent=String(n)}
  function save(n){try{localStorage.setItem(KEY,String(n))}catch(e){}}
  try{var v=parseInt(localStorage.getItem(KEY),10);if(isFinite(v)&&v>=0)cached=v}catch(e){}
  if(cached!==null)show(cached);
  /* البديل المحلي: لو العميل مسجل حسابه على الجهاز ده ولسه ما اتحسبش، زوّد العدد المحفوظ بواحد */
  function countLocal(){
    try{
      var a=JSON.parse(localStorage.getItem(ACCT)||"null");
      if(a&&a.phone&&localStorage.getItem(PKEY)!==a.phone){
        localStorage.setItem(PKEY,a.phone);
        cached=(cached===null?0:cached)+1;save(cached);show(cached);
      }
    }catch(e){}
  }
  function load(){
    if(typeof fetch!=="function"){countLocal();return}
    fetch(FB_URL).then(function(r){if(!r.ok)throw new Error("fb");return r.json()}).then(function(d){
      var n=null;
      if(typeof d==="number"&&isFinite(d)&&d>=0)n=Math.floor(d);
      else if(d&&typeof d==="object"&&typeof d.count==="number"&&isFinite(d.count)&&d.count>=0)n=Math.floor(d.count);
      if(n===null){countLocal();return}
      cached=n;save(n);show(n);
    }).catch(function(){countLocal()});
  }
  load();
  var btn=document.getElementById("acctLoginBtn");
  if(btn)btn.addEventListener("click",function(){setTimeout(function(){countLocal()},400)});
})();
;
/* ربط الحسابات والطلبات والبونص بقاعدة Firebase المشتركة:
   - التسجيل بيتحفظ تحت accounts/{phone} بحقول name وphone وcreatedAt، ولو الحساب جديد عدّاد accountsCount بيزيد 1.
   - كل طلب واتساب بيتحفظ تحت orders/{phone}/{orderId} بحقول total وdate وtime وzone وpayment وitems.
   - شاشة الحساب بتقرأ الطلبات من Firebase وتدمجها مع المحلية، وعدّاد البونص بيتحسب من عدد طلبات العميل في القاعدة.
   - أي فشل في الاتصال بيكمّل بالنسخة المحلية على الجهاز كبديل من غير ما أي وظيفة تتعطل.
   - عقدة التقييمات ratings مش بتتلمس هنا خالص. */
(function(){
  var BASE="https://koshari-afandina-default-rtdb.europe-west1.firebasedatabase.app";
  window.__fbCounts=window.__fbCounts||{};
  var lastFetch={};
  function digits(s){return String(s).replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c);});}
  function fmtDate(ts){var t=new Date(ts);return digits(t.getDate())+"/"+digits(t.getMonth()+1)+"/"+digits(t.getFullYear());}
  function fmtTime(ts){var t=new Date(ts),h=t.getHours(),mi=t.getMinutes(),ap=h>=12?"م":"ص";h=h%12;if(h===0)h=12;return digits(h)+":"+(mi<10?"0":"")+digits(mi)+" "+ap;}
  function validPhone(p){return /^01[0-9]{9}$/.test(String(p||""));}
  function put(path,obj){return fetch(BASE+path,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(obj)});}

  /* تسجيل الحساب في Firebase، وزيادة عدّاد المشتركين لو الحساب جديد فعلاً */
  window.fbReg=function(name,phone){
    if(typeof fetch!=="function"||!validPhone(phone))return;
    fetch(BASE+"/accounts/"+phone+".json").then(function(r){
      if(!r.ok)return{known:false,val:null};
      return r.json().then(function(v){return{known:true,val:v};});
    }).then(function(res){
      var isNew=res.known&&!res.val;
      var created=(res.val&&typeof res.val.createdAt==="number")?res.val.createdAt:Date.now();
      return put("/accounts/"+phone+".json",{name:name,phone:phone,createdAt:created}).then(function(r2){
        if(!r2||!r2.ok||!isNew)return;
        return fetch(BASE+"/accountsCount.json").then(function(r){return r.ok?r.json():null;}).then(function(cur){
          var n=(typeof cur==="number"&&isFinite(cur)&&cur>=0)?Math.floor(cur):0;
          return put("/accountsCount.json",n+1).then(function(r3){
            if(r3&&r3.ok){
              try{localStorage.setItem("afandina_subs_count",String(n+1));}catch(e){}
              var el=document.getElementById("subsCount");
              if(el)el.textContent=String(n+1);
            }
          });
        });
      });
    }).catch(function(){});
  };

  /* حفظ الطلب في Firebase — الـ orderId هو وقت الطلب نفسه عشان يطابق النسخة المحلية */
  window.fbSaveOrder=function(phone,items,total,zone,payment,ts){
    if(typeof fetch!=="function"||!validPhone(phone))return;
    var when=ts||Date.now();
    var body={total:total,date:fmtDate(when),time:fmtTime(when),zone:zone||"",payment:payment||"",items:(items||[]).map(function(l){return{k:l.k,label:l.label,qty:l.qty,price:l.price};})};
    put("/orders/"+phone+"/"+String(when)+".json",body).then(function(r){
      if(r&&r.ok){
        if(typeof window.__fbCounts[phone]==="number")window.__fbCounts[phone]+=1;
        else{
          var c=0;
          try{var all=JSON.parse(localStorage.getItem("afandina_orders")||"{}");if(Array.isArray(all[phone]))c=all[phone].length;}catch(e){}
          window.__fbCounts[phone]=c;
        }
        if(typeof w==="function")w();
      }
    }).catch(function(){});
  };

  /* قراءة طلبات العميل من Firebase ودمجها مع المحلية + تحديث عدّاد البونص */
  window.fbSyncOrders=function(phone){
    if(typeof fetch!=="function"||!validPhone(phone))return;
    var now=Date.now();
    if(lastFetch[phone]&&now-lastFetch[phone]<10000)return;
    lastFetch[phone]=now;
    fetch(BASE+"/orders/"+phone+".json").then(function(r){return r.ok?r.json():undefined;}).then(function(data){
      if(data===undefined)return;
      if(data===null){window.__fbCounts[phone]=0;if(typeof w==="function")w();return;}
      if(typeof data!=="object")return;
      var ids=Object.keys(data);
      window.__fbCounts[phone]=ids.length;
      try{
        var all=JSON.parse(localStorage.getItem("afandina_orders")||"{}")||{};
        var local=Array.isArray(all[phone])?all[phone]:[];
        var byTs={};
        local.forEach(function(o){if(o&&typeof o.ts==="number")byTs[o.ts]=o;});
        var merged=[];
        ids.forEach(function(id){
          var o=data[id];
          var ts=parseInt(id,10);
          if(!o||!isFinite(ts))return;
          var entry={ts:ts,total:o.total,items:Array.isArray(o.items)?o.items.map(function(l){return{k:l.k,label:l.label,qty:l.qty,price:l.price};}):[]};
          if(byTs[ts]&&byTs[ts].trackId)entry.trackId=byTs[ts].trackId;
          merged.push(entry);
          delete byTs[ts];
        });
        Object.keys(byTs).forEach(function(k){merged.push(byTs[k]);});
        merged.sort(function(a,b){return b.ts-a.ts;});
        if(merged.length>20)merged=merged.slice(0,20);
        all[phone]=merged;
        localStorage.setItem("afandina_orders",JSON.stringify(all));
      }catch(e){}
      var ov=document.getElementById("acctOverlay");
      if(ov&&!ov.hidden&&typeof se==="function")se();
      if(typeof w==="function")w();
    }).catch(function(){});
  };

  /* عند فتح السايت: لو العميل مسجل، هات عدد طلباته من Firebase عشان البونص يبقى مظبوط من أول لحظة */
  try{
    var a=JSON.parse(localStorage.getItem("afandina_account")||"null");
    if(a&&validPhone(a.phone))window.fbSyncOrders(String(a.phone));
  }catch(e){}
})();
;
/* نظام التقييم الجديد — تقييم واحد فقط لكل عميل، مربوط برقم التليفون:
   - صندوق التقييم بيظهر للعميل المسجل أول مرة بس: بعد ما يسجل حسابه، أو عند أول فتح للسايت وهو مسجل،
     ويفضل يظهر في كل زيارة لحد ما يقيّم مرة واحدة، وبعدها ما يظهرش تاني أبداً — ولا بعد كل أوردر.
   - التقييم بيتحفظ في Firebase المشتركة تحت userRatings/{phone} (النجوم والسبب والاسم والوقت)،
     ورقم التليفون هو الهوية اللي مش بتتغير: لو العميل غيّر اسمه بنفس الرقم، تقييمه يفضل محفوظ ومش هيتطلب منه تاني.
   - مجموع التقييمات ratings {count,sum} بيزيد مرة واحدة بس لكل رقم تليفون، وعداد المقدمة والمتوسط
     بيتحدثوا فوراً لحظة الضغط على «أرسل رأيك» من غير ما يستنى أي حاجة.
   - 4-5 نجوم: زرار «أرسل رأيك» بيبعت التقييم على طول من غير خانة كتابة. 1-3 نجوم: بتتفتح خانة يكتب فيها رأيه الأول.
   - النجوم الخمسة في صف واحد أفقي جوة إطار الصندوق. وأي فشل في الاتصال بيكمّل بالحفظ المحلي كبديل. */
(function(){
  var BASE="https://koshari-afandina-default-rtdb.europe-west1.firebasedatabase.app";
  var ACCT_KEY="afandina_account", RATED_KEY="afandina_rated_phones", AGG_KEY="afandina_rating";
  var overlay=document.getElementById("rateOverlay");
  if(!overlay)return;
  var starsEl=document.getElementById("rateStars"),
      submitBtn=document.getElementById("rateSubmit"),
      lowBox=document.getElementById("rateLow"),
      sendBtn=document.getElementById("rateSend"),
      thanksEl=document.getElementById("rateThanks"),
      reasonEl=document.getElementById("rateReason"),
      closeBtn=document.getElementById("rateClose");
  var sel=0, sent=false, dismissed=false, tries=0;

  function normPhone(p){return String(p||"").replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c);}).replace(/[\s\-()]+/g,"");}
  function getAccount(){try{var a=JSON.parse(localStorage.getItem(ACCT_KEY)||"null");if(a&&a.name&&/^01\d{9}$/.test(normPhone(a.phone)))return a;}catch(e){}return null;}
  function ratedMap(){try{var v=JSON.parse(localStorage.getItem(RATED_KEY)||"{}");if(v&&typeof v==="object")return v;}catch(e){}return {};}
  function hasRated(phone){var v=ratedMap()[phone];return !!(v&&typeof v.stars==="number");}
  function markRated(phone,stars){try{var map=ratedMap();map[phone]={stars:stars,ts:Date.now()};localStorage.setItem(RATED_KEY,JSON.stringify(map));}catch(e){}}
  function aggLocal(){try{var v=JSON.parse(localStorage.getItem(AGG_KEY)||"null");if(v&&typeof v.count==="number"&&typeof v.sum==="number"&&v.count>=1&&v.sum>=v.count&&v.sum<=v.count*5)return{count:v.count,sum:v.sum};}catch(e){}return{count:16,sum:80};}
  function validAgg(v){return !!v&&typeof v.count==="number"&&typeof v.sum==="number"&&isFinite(v.count)&&isFinite(v.sum)&&v.count>=1&&v.sum>=v.count&&v.sum<=v.count*5;}
  function applyAgg(count,sum,stars){
    var avgEl=document.getElementById("heroRatingAvg"),cntEl=document.getElementById("heroRatingCount");
    if(avgEl)avgEl.textContent=(sum/count).toFixed(1);
    if(cntEl)cntEl.textContent=String(count);
    try{var v={};try{v=JSON.parse(localStorage.getItem(AGG_KEY)||"{}")||{};}catch(e){}v.count=count;v.sum=sum;if(typeof stars==="number")v.userRating=stars;localStorage.setItem(AGG_KEY,JSON.stringify(v));}catch(e){}
  }
  function busyElsewhere(){
    var t=document.getElementById("trackOverlay"),d=document.getElementById("drawer");
    if(t&&!t.hidden)return true;
    if(d&&d.classList.contains("open"))return true;
    return false;
  }
  function paint(){
    if(starsEl)starsEl.querySelectorAll("[data-rate-star]").forEach(function(b){
      var n=parseInt(b.getAttribute("data-rate-star"),10)||0;
      b.classList.toggle("on",sel>0&&n<=sel);
    });
    if(sent){if(submitBtn)submitBtn.hidden=true;if(lowBox)lowBox.hidden=true;if(thanksEl)thanksEl.hidden=false;return;}
    if(thanksEl)thanksEl.hidden=true;
    if(sel>=4){if(submitBtn)submitBtn.hidden=false;if(lowBox)lowBox.hidden=true;}
    else if(sel>=1){if(submitBtn)submitBtn.hidden=true;if(lowBox)lowBox.hidden=false;}
    else{if(submitBtn)submitBtn.hidden=true;if(lowBox)lowBox.hidden=true;}
  }
  function openBox(){
    sel=0;sent=false;tries=0;
    if(reasonEl)reasonEl.value="";
    paint();
    overlay.hidden=false;
    document.body.style.overflow="hidden";
  }
  function closeBox(){
    overlay.hidden=true;
    if(!sent)dismissed=true;
    var t=document.getElementById("trackOverlay"),a=document.getElementById("acctOverlay");
    if((!t||t.hidden)&&(!a||a.hidden))document.body.style.overflow="";
  }
  function maybeShow(){
    if(dismissed||!overlay.hidden)return;
    var acct=getAccount();
    if(!acct)return;
    var phone=normPhone(acct.phone);
    if(hasRated(phone))return;
    if(busyElsewhere()){if(tries<10){tries++;setTimeout(maybeShow,2500);}return;}
    if(typeof fetch!=="function"){openBox();return;}
    fetch(BASE+"/userRatings/"+phone+".json").then(function(r){return r.ok?r.json():undefined;}).then(function(v){
      if(v&&typeof v.stars==="number"){markRated(phone,v.stars);return;}
      if(dismissed||!overlay.hidden||hasRated(phone)||busyElsewhere())return;
      openBox();
    }).catch(function(){
      if(!dismissed&&overlay.hidden&&!hasRated(phone)&&!busyElsewhere())openBox();
    });
  }
  function sendRating(){
    if(sent||sel<1)return;
    var acct=getAccount();
    if(!acct)return;
    var phone=normPhone(acct.phone), stars=sel;
    var reason=(stars<=3&&reasonEl)?reasonEl.value.trim():"";
    sent=true;
    paint();
    markRated(phone,stars);
    /* تحديث فوري لعداد التقييمات والمتوسط في المقدمة لحظة الضغط على «أرسل رأيك» */
    var base=aggLocal();
    applyAgg(base.count+1,base.sum+stars,stars);
    setTimeout(closeBox,1800);
    if(typeof fetch!=="function")return;
    fetch(BASE+"/userRatings/"+phone+".json").then(function(r){return r.ok?r.json():undefined;}).then(function(existing){
      if(existing&&typeof existing.stars==="number"){
        /* الرقم ده قيّم قبل كده (مثلاً من جهاز تاني): التقييم محفوظ ومش بنزوّد العداد، وبنظبط المقدمة على أرقام القاعدة */
        markRated(phone,existing.stars);
        return fetch(BASE+"/ratings.json").then(function(r){return r.ok?r.json():null;}).then(function(v){if(validAgg(v))applyAgg(v.count,v.sum,existing.stars);});
      }
      var body={stars:stars,name:acct.name||"",ts:Date.now()};
      if(reason)body.reason=reason;
      return fetch(BASE+"/userRatings/"+phone+".json",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}).then(function(){
        return fetch(BASE+"/ratings.json").then(function(r){return r.ok?r.json():null;}).then(function(v){
          var b2=validAgg(v)?{count:v.count,sum:v.sum}:base;
          return fetch(BASE+"/ratings.json",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({count:b2.count+1,sum:b2.sum+stars})}).then(function(r2){
            if(r2&&r2.ok)applyAgg(b2.count+1,b2.sum+stars,stars);
          });
        });
      });
    }).catch(function(){});
  }

  if(starsEl)starsEl.addEventListener("click",function(e){
    var b=e.target.closest("[data-rate-star]");
    if(!b||sent)return;
    var n=parseInt(b.getAttribute("data-rate-star"),10)||0;
    if(n<1)return;
    sel=n;
    paint();
  });
  if(submitBtn)submitBtn.addEventListener("click",sendRating);
  if(sendBtn)sendBtn.addEventListener("click",sendRating);
  if(closeBtn)closeBtn.addEventListener("click",closeBox);
  overlay.addEventListener("click",function(e){if(e.target===overlay)closeBox();});

  /* بعد إتمام التسجيل أو تسجيل الدخول: لو العميل لسه ما قيّمش، يبان له الصندوق */
  var loginBtn=document.getElementById("acctLoginBtn");
  if(loginBtn)loginBtn.addEventListener("click",function(){dismissed=false;tries=0;setTimeout(maybeShow,700);});

  /* عند فتح السايت: لو العميل مسجل ولسه ما قيّمش، يبان له الصندوق أول مرة */
  setTimeout(maybeShow,1500);
})();
;
/* ضمان ظهور صندوق رقم المحفظة عند اختيار «محفظة كاش» أو «إنستاباي»:
   مستمع مستقل بيعيد إظهار الصندوق وضبط عنوانه وتعليماته حسب الطريقة المختارة،
   وبيمرّر الدرج تلقائيًا لحد الصندوق عشان العميل يشوفه فعلًا على شاشة الموبايل
   بدل ما يظهر تحت منطقة العرض من غير ما ياخد باله. */
(function(){
  var WALLET_NOTE="حوّل إجمالي الطلب على رقم المحفظة ده، وبعد ما تبعت الطلب على واتساب ابعت سكرين شوت التحويل على الواتساب عشان نأكّد طلبك.";
  var INSTA_NOTE="افتح تطبيق إنستاباي وحوّل إجمالي الطلب (تحويل لمحفظة) على الرقم ده، وبعد ما تبعت الطلب على واتساب ابعت سكرين شوت التحويل على الواتساب عشان نأكّد طلبك.";
  function reveal(box){
    var reduce=false;
    try{reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
    var go=function(){try{box.scrollIntoView({block:"nearest",behavior:reduce?"auto":"smooth"});}catch(e){try{box.scrollIntoView();}catch(e2){}}};
    if(window.requestAnimationFrame)requestAnimationFrame(function(){setTimeout(go,60);});
    else setTimeout(go,60);
  }
  document.addEventListener("click",function(e){
    var t=e.target&&e.target.closest?e.target.closest("[data-payment]"):null;
    if(!t)return;
    var method=t.getAttribute("data-payment");
    var box=document.getElementById("walletBox");
    if(!box)return;
    if(method==="wallet"||method==="instapay"){
      var title=document.getElementById("walletTitle");
      var note=document.getElementById("walletNote");
      if(method==="instapay"){
        if(title)title.textContent="رقم المحفظة (اتصالات كاش)";
        if(note)note.textContent=INSTA_NOTE;
      }else{
        if(title)title.textContent="رقم المحفظة";
        if(note)note.textContent=WALLET_NOTE;
      }
      box.hidden=false;
      reveal(box);
    }else{
      box.hidden=true;
    }
  });
})();
;
/* ===== تمرير سلس عند الضغط على صنف في شريط الأصناف: انزلاق سريع من غير لاج أو تقطيع ===== */
(function(){
  var glideOn=false, gen=0, prevBehavior="";
  function restore(){
    glideOn=false;
    window.__catGlide=false;
    try{document.documentElement.style.scrollBehavior=prevBehavior;}catch(e){}
  }
  function stop(){
    gen++;
    if(glideOn)restore();
  }
  window.__catGlideTo=function(el){
    if(!el)return;
    stop();
    var reduce=false;
    try{reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
    var margin=0;
    try{margin=parseFloat(window.getComputedStyle(el).scrollMarginTop)||0;}catch(e){}
    var target=el.getBoundingClientRect().top+window.pageYOffset-margin;
    var start=window.pageYOffset, dist=target-start;
    if(reduce||Math.abs(dist)<4){window.scrollTo(0,target);return;}
    var myGen=++gen;
    glideOn=true;
    window.__catGlide=true;
    try{prevBehavior=document.documentElement.style.scrollBehavior||"";document.documentElement.style.scrollBehavior="auto";}catch(e){}
    var dur=Math.min(850,Math.max(320,Math.abs(dist)*0.32));
    var t0=null;
    function step(ts){
      if(myGen!==gen)return;
      if(!t0)t0=ts;
      var p=Math.min(1,(ts-t0)/dur);
      var e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      window.scrollTo(0,start+dist*e);
      if(p<1){window.requestAnimationFrame(step);}
      else restore();
    }
    window.requestAnimationFrame(step);
  };
  window.addEventListener("wheel",stop,{passive:true});
  window.addEventListener("touchstart",stop,{passive:true});
})();
;
/* ===== عزل التتبع والطلبات بين الحسابات على نفس الجهاز =====
   التتبع النشط بقى مربوط برقم تليفون صاحبه (afandina_tracks_by_phone).
   الحارس ده بيراقب أي تبديل للحساب المسجل (دخول بحساب تاني أو تسجيل خروج)
   وبيعمل الآتي فوراً من غير إعادة تحميل الصفحة:
   - بيخفي كروت تتبع الحساب القديم وبيفضي قائمة التتبع الحالية، فزرار
     «تتبع طلبك» وعدّاد الطلبات النشطة بيختفوا أو يبقوا بتوع الحساب الجديد بس.
   - بيسترجع تتبع الحساب الجديد (لو ليه طلب شغال) من خانته الخاصة بس.
   - بيمسح اسم ورقم الحساب القديم من نموذج الطلب وبيعبي بيانات الحساب الحالي.
   - بيحدّث شاشة الحساب عشان عدد الطلبات وحالة كل طلب وحالة البونص يبقوا
     بتوع الحساب اللي داخل حالياً وبس. */
(function(){
  function curPhone(){
    try{
      if(typeof oe==="function"&&typeof Re==="function"){
        var a=oe();
        if(a&&a.phone)return Re(a.phone);
      }
    }catch(e){}
    return "";
  }
  var lastPhone=curPhone();
  function readMap(){
    try{
      var v=JSON.parse(localStorage.getItem("afandina_tracks_by_phone")||"null");
      if(v&&typeof v==="object"&&!Array.isArray(v))return v;
    }catch(e){}
    return {};
  }
  function restoreFor(phone){
    if(!phone)return;
    var sv=readMap()[phone];
    if(!Array.isArray(sv)||!sv.length)return;
    var tpl=document.getElementById("trackCardTemplate"),park=document.getElementById("trackPark");
    if(!tpl||!park)return;
    var now=Date.now();
    sv.forEach(function(s){
      if(!s||typeof s.start!=="number"||!Array.isArray(s.durations)||s.durations.length<3)return;
      var tot=s.durations[0]+s.durations[1]+s.durations[2];
      if(now-s.start>=tot)return;
      if(f.filter(function(v){return v.id===s.id;}).length)return;
      var n={id:s.id||0,num:s.num||s.id||0,start:s.start,durations:s.durations,totalMs:tot,stage:-1,arrived:!1,items:Array.isArray(s.items)?s.items:[],notified:s.notified||{},card:null,phone:phone};
      var d=tpl.content.firstElementChild.cloneNode(!0);
      d.setAttribute("data-order-id",String(n.id));
      var numEl=d.querySelector(".track-order-num");
      if(numEl&&typeof m==="function")numEl.textContent="طلب "+m(n.num);
      park.appendChild(d);
      n.card=d;
      f.push(n);
      if(n.id>Y)Y=n.id;
      if(typeof at==="function")at(n);
      if(typeof _e==="function")_e(d);
    });
  }
  function applyScope(){
    var phone=curPhone();
    if(phone===lastPhone)return;
    lastPhone=phone;
    try{
      /* تتبع الحساب القديم محفوظ أصلاً في خانته برقم تليفونه — نشيل كروته من الشاشة بس */
      for(var i=0;i<f.length;i++){
        if(f[i].card&&f[i].card.parentNode)f[i].card.parentNode.removeChild(f[i].card);
      }
      f.length=0;
      if(typeof E!=="undefined"&&E){clearInterval(E);E=null;}
      var ov=document.getElementById("trackOverlay");
      if(ov&&!ov.hidden){
        ov.hidden=true;
        var ao=document.getElementById("acctOverlay");
        if(!ao||ao.hidden)document.body.style.overflow="";
      }
      restoreFor(phone);
      if(typeof F==="function")F();
      if(f.length){
        if(typeof M==="function")M();
        if(typeof re==="function")re();
      }
      /* نموذج الطلب: امسح هوية الحساب القديم وحط بيانات الحساب الحالي */
      var fn=document.getElementById("fName"),fp=document.getElementById("fPhone");
      if(fn)fn.value="";
      if(fp)fp.value="";
      if(typeof le==="function")le();
      if(typeof w==="function")w();
      /* شاشة الحساب لو مفتوحة: حدّث الطلبات والبونص بتوع الحساب الحالي */
      var ao2=document.getElementById("acctOverlay");
      if(ao2&&!ao2.hidden&&phone&&typeof se==="function")se();
    }catch(e){}
  }
  var loginBtn=document.getElementById("acctLoginBtn");
  if(loginBtn)loginBtn.addEventListener("click",function(){setTimeout(applyScope,80);setTimeout(applyScope,450);});
  var logoutBtn=document.getElementById("acctLogout");
  if(logoutBtn)logoutBtn.addEventListener("click",function(){setTimeout(applyScope,80);setTimeout(applyScope,450);});
  window.addEventListener("storage",function(e){if(e.key==="afandina_account")applyScope();});
  setInterval(applyScope,400);
})();
