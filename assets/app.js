(function(){
var $=function(i){return document.getElementById(i)};
var eur=function(n){return n.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €"};
var b=$("burger"),nav=$("nav");
if(b)b.addEventListener("click",function(){var o=nav.classList.toggle("open");b.setAttribute("aria-expanded",o)});
/* Referenzen-Filter */
var tg=document.querySelectorAll(".tags button"),rm=$("refmore"),cur="alle",open_=false;
function refs(){var n=0;document.querySelectorAll("#refs li").forEach(function(li){
var m=cur==="alle"?(open_||li.dataset.h==="1"):(li.dataset.t||"").split(" ").indexOf(cur)>-1;li.hidden=!m;if(m)n++});
if(rm){rm.hidden=cur!=="alle";rm.textContent=open_?"Nur Highlights anzeigen":"Alle Referenzen anzeigen";rm.setAttribute("aria-expanded",open_)}
if($("rc"))$("rc").textContent=n+" Referenzen angezeigt"}
tg.forEach(function(t){t.addEventListener("click",function(){tg.forEach(function(x){x.setAttribute("aria-pressed",x===t)});cur=t.dataset.k;refs()})});
if(rm){rm.addEventListener("click",function(){open_=!open_;refs()});refs()}
/* Preisrechner aufklappen */
var cb=$("calcbox");
function openCalc(){if(cb&&!cb.open)cb.open=true}
if(cb){if(location.hash==="#preisrechner"||new URLSearchParams(location.search).get("o"))openCalc();
window.addEventListener("hashchange",function(){if(location.hash==="#preisrechner"){openCalc();$("preisrechner").scrollIntoView()}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href$='#preisrechner']");if(a){if(a.dataset.o){var ck=$("c_"+a.dataset.o);if(ck&&!ck.checked){ck.checked=true;ck.dispatchEvent(new Event("change",{bubbles:true}))}}openCalc();var n=$("nav");if(n)n.classList.remove("open")}})}
/* Angebots-Details per Anker oeffnen */
function openOffer(){var h=location.hash;if(h.indexOf("#angebot-")===0){var c=$(h.slice(1));if(c){var d=c.querySelector("details");if(d)d.open=true;c.scrollIntoView({behavior:"smooth"})}}}
window.addEventListener("hashchange",openOffer);openOffer();
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href*='#angebot-']");if(a){var id=a.getAttribute("href").split("#")[1];setTimeout(function(){var c=$(id);if(c){var d=c.querySelector("details");if(d)d.open=true}},0);var n=$("nav");if(n)n.classList.remove("open")}});
/* Preise – unveraendert aus dem bestehenden Rechner */
var P={fy:3,ir:4.5,pz:6,cr:4},NAMES={fy:"Frozen Yogurt",ir:"Ice Roll",pz:"Pizza",cr:"Crêpes"},PER={fy:3,ir:4.5,pz:6,cr:4};
function calc(){
var km=Math.max(0,+$("km").value||0),q={},ot=$("ot").checked,gt=$("gt").checked,ind=$("ind").checked,warn="";
Object.keys(P).forEach(function(k){q[k]=$("c_"+k).checked?Math.max(0,+$("q_"+k).value||0):0;$("o_"+k).classList.toggle("on",$("c_"+k).checked)});
if(q.pz>200){warn="Über 200 Pizzen: bitte individuell anfragen.";q.pz=200}
var base=q.pz*6+q.fy*3+q.ir*4.5+q.cr*4+(ot?200:0)+(gt?200:0);
var any=base>0;
var cat=Math.max(base,250),rab=cat>2000?.15:cat>1000?.10:0,disc=cat*rab,fahrt=km*2*.35,tot=cat-disc+fahrt;
var rows=[];
Object.keys(P).forEach(function(k){if(q[k])rows.push([NAMES[k]+" ("+q[k]+" × "+eur(PER[k])+")",eur(q[k]*PER[k])])});
if(ot)rows.push(["Oldtimer-Verkaufswagen (Outdoor)",eur(200)]);
if(gt)rows.push(["Große Eventtheke",eur(200)]);
if(any&&base<250)rows.push(["Aufschlag auf Mindestumsatz",eur(250-base)]);
if(rab)rows.push(["Rabatt "+rab*100+" %","−"+eur(disc)]);
if(any)rows.push(["Fahrtkosten ("+km*2+" km × 0,35 €)",eur(fahrt)]);
var big=ind||q.pz>=200||cat>2000||+$("g").value>300;
$("out").innerHTML=any?rows.map(function(r){return"<tr><td>"+r[0]+"</td><td>"+r[1]+"</td></tr>"}).join("")+(warn?'<tr><td colspan="2" class="warn">'+warn+"</td></tr>":"")+'<tr class="tot"><td>Geschätzter Gesamtpreis (netto)</td><td>'+eur(tot)+"</td></tr>":'<tr><td colspan="2">Wählen Sie ein Angebot und die Anzahl der Portionen.</td></tr>';
$("kind").textContent=big?"Umfangreiche Veranstaltung – wir stimmen Details persönlich mit Ihnen ab.":"Einfache Buchungsanfrage – Sie erhalten schnell eine Rückmeldung.";
var txt=any?rows.map(function(r){return r[0]+": "+r[1]}).join("\n")+(warn?"\n"+warn:"")+"\nGeschätzter Gesamtpreis (netto): "+eur(tot):"";
var d={txt:txt,o:Object.keys(P).filter(function(k){return q[k]}).map(function(k){return NAMES[k]+": "+q[k]}),ot:ot,gt:gt,pav:$("pav").checked,ind:ind,km:km,g:$("g").value,dt:$("dt").value,pl:$("pl").value,ev:$("ev").value,est:any?eur(tot):"",kind:big?"umfangreich":"einfach"};
window.__c=d;
}
if($("out")){
var qs=new URLSearchParams(location.search).get("o");
document.querySelectorAll(".calc input,.calc select").forEach(function(i){i.addEventListener("input",calc);i.addEventListener("change",calc)});
Object.keys(P).forEach(function(k){$("c_"+k).addEventListener("change",function(){var g=+$("g").value;if(this.checked&&g&&!+$("q_"+k).value)$("q_"+k).value=Math.min(g,k==="pz"?200:g)})});
if(qs&&$("c_"+qs)){$("c_"+qs).checked=true}
calc();
}
/* Anfrage */
var f=$("form");
function fill(c){
$("pre").hidden=false;$("pre").textContent="Aus dem Preisrechner übernommen"+(c.est?" · geschätzt "+c.est+" (netto)":"")+" – bitte prüfen und bei Bedarf anpassen.";
["g","dt","pl","ev"].forEach(function(k){if(c[k]&&$("f_"+k))$("f_"+k).value=c[k]});
$("f_art").value=c.ind?"Individuelles Catering-Konzept":(c.kind==="umfangreich"?"Umfangreiche Veranstaltung":"Einfache Buchung");
$("f_msg").value="Berechnung aus dem Preisrechner:\n"+(c.txt||(c.o||[]).join(", ")||"–")+"\n\nOldtimer-Verkaufswagen: "+(c.ot?"ja":"nein")+"\nGroße Eventtheke: "+(c.gt?"ja":"nein")+"\nPavillon 3 × 3 m: "+(c.pav?"ja":"nein")+"\nEntfernung (einfache Strecke): "+c.km+" km\n";}
if(f){
try{var c0=JSON.parse(new URLSearchParams(location.search).get("c")||"null");if(c0)fill(c0)}catch(e){}
var go=$("go");
if(go)go.addEventListener("click",function(e){e.preventDefault();var d=window.__c;if(d)fill(d);var t=$("anfrage-form");t.scrollIntoView({behavior:"smooth"});setTimeout(function(){$("f_name").focus({preventScroll:true})},500)});
var build=function(){var v=function(i){return $(i).value};
return "Anfrageart: "+v("f_art")+"\nName: "+v("f_name")+"\nFirma: "+v("f_firma")+"\nTelefon: "+v("f_tel")+"\nE-Mail: "+v("f_mail")+"\nAnlass: "+v("f_ev")+"\nDatum: "+v("f_dt")+"\nOrt: "+v("f_pl")+"\nGäste: "+v("f_g")+"\n\n"+v("f_msg")};
f.addEventListener("submit",function(e){e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}
location.href="mailto:info@null-grad.net?subject="+encodeURIComponent("Cateringanfrage – "+$("f_art").value)+"&body="+encodeURIComponent(build())});
$("wa").addEventListener("click",function(e){e.currentTarget.href="https://wa.me/4917621533952?text="+encodeURIComponent("Hallo NULL GRAD, ich habe eine Anfrage:\n"+build())});
}
})();
