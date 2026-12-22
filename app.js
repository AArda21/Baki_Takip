import{baslat}from"./veri.js";
import ayarlar from"./ayar.js";

const $=i=>document.getElementById(i),KIM=["Kim?","Akif","Batu","İkimiz"],AY=["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const SIM={konusma:["Konuşma",'<path d="M10 18h46v32H32L20 62V50H10z"/><path d="M64 36h18v32H72v11L60 68H38V58"/><path d="M22 30h22M22 39h14"/>'],
makas:["Makas",'<circle cx="22" cy="70" r="11"/><circle cx="66" cy="70" r="11"/><path d="M28 60 62 10M60 60 26 10"/><circle cx="44" cy="37" r="2.5"/>'],
karekod:["Karekod standı",'<path d="M22 8h48v58H22zM10 80h72L70 66H22z"/><path d="M30 16h12v12H30zM50 16h12v12H50zM30 38h12v12H30z"/><path d="M50 38h5v5M62 38v12h-7M30 58h32"/>'],
dukkan:["Dükkân",'<path d="M12 38v42h68V38M8 38 16 14h60l8 24z"/><path d="M8 38a9.5 9.5 0 0 0 19 0 9.5 9.5 0 0 0 19 0 9.5 9.5 0 0 0 19 0 9.5 9.5 0 0 0 19 0M31 14l-4 24M46 14v24M61 14l4 24M22 58h20v22M52 58h18v12H52z"/>'],
gozluk:["Gözlük",'<circle cx="25" cy="52" r="16"/><circle cx="67" cy="52" r="16"/><path d="M41 50q5-6 10 0M9 50l5-24h8M83 50l-5-24h-8"/>'],
kup:["3D ürün",'<path d="M46 10 78 28v36L46 82 14 64V28zM14 28l32 18 32-18M46 46v36"/>'],
video:["Video",'<rect x="10" y="26" width="50" height="40" rx="6"/><path d="M60 42l22-12v32L60 50z"/>'],
kod:["Yazılım",'<rect x="10" y="16" width="72" height="60" rx="6"/><path d="M10 30h72M34 44 24 53l10 9M58 44l10 9-10 9M50 42l-8 22"/>'],
para:["Satış",'<path d="M14 14h34l32 32-32 32-34-34z"/><circle cx="30" cy="30" r="5"/>']};
$("b-simge").innerHTML=Object.entries(SIM).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join("");
const tr=s=>{const p=String(s||"").split("-");return p.length===3&&AY[p[1]-1]?+p[2]+" "+AY[p[1]-1]:"Tarih yok"};
const bugun=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
let B=[],G=[],K=[],db=null,hazir=false,yazi="";
const isler=b=>G.filter(g=>g.baslik===b).sort((x,y)=>(x.tarih||"9999").localeCompare(y.tarih||"9999")||(x.sira||0)-(y.sira||0));
const NS="http://www.w3.org/2000/svg",H=1092;

function ciz(){
  B.sort((x,y)=>(x.sira||0)-(y.sira||0));
  const T=B.flatMap(b=>isler(b.id)),N=T.length,n=T.filter(x=>x.bitti).length,gun=bugun(),tam=N>0&&n===N;
  $("n").textContent=$("mini").textContent=n+"/"+N;
  const h=H/Math.max(N,1),bos=tam?0:Math.min(5,h*.15);
  while($("kes").children.length>n)$("kes").lastChild.remove();
  while($("kes").children.length<n){const r=document.createElementNS(NS,"rect");r.setAttribute("x",0);r.setAttribute("width",1230);$("kes").append(r)}
  [...$("kes").children].forEach((r,i)=>{r.setAttribute("y",H-(i+1)*h+bos);r.setAttribute("height",h-bos+(tam?1:0))});
  $("uc").setAttribute("transform",`translate(0 ${Math.max(H-n*h-6,48)})`);$("uc").style.display=tam?"none":"";
  const s=T.filter(x=>!x.bitti).sort((x,y)=>(x.tarih||"9999").localeCompare(y.tarih||"9999"))[0];
  $("sira").textContent=!hazir?"Yükleniyor":s?"Sıradaki: "+s.ad+(s.tarih?", "+tr(s.tarih):""):N?"Hepsi bitti, logo tamam":"İlk işi ekleyin";
  const od=document.activeElement?.id;
  $("liste").innerHTML=B.map((b,i)=>{const L=isler(b.id),t=L.map(x=>x.tarih).filter(Boolean);
    const ar=t.length?(t[0]===t.at(-1)?tr(t[0]):tr(t[0])+" - "+tr(t.at(-1)))+", ":"";
    return `<section class="a${i%3+1}"><div class="w"><div class="bas"><div><h2>${esc(b.ad)}</h2><p>${ar}${L.length?L.filter(x=>x.bitti).length+"/"+L.length+" bitti":"henüz iş yok"}</p><button type="button" class="kal" id="d-${esc(b.id)}" data-bas="${esc(b.id)}">Başlığı düzenle</button></div><svg viewBox="0 0 92 92" aria-hidden="true">${(SIM[b.simge]||SIM.kup)[1]}</svg></div>`+
    L.map(g=>{const k=esc(g.id),gc=!g.bitti&&g.tarih&&g.tarih<=gun;return `<div class="is${g.bitti?" ok":""}"><label><input type="checkbox" id="c-${k}" data-bit="${k}"${g.bitti?" checked":""}><span><b>${esc(g.ad)}</b>${g.olcut?`<small>${esc(g.olcut)}</small>`:""}</span></label><div class="sag"><button type="button" class="gun${gc?" gec":""}" id="g-${k}" data-is="${k}" aria-label="${esc(g.ad)}, düzenle">${!g.bitti&&g.tarih===gun?"Bugün":tr(g.tarih)+(gc?", gecikti":"")}</button><button type="button" id="k-${k}" data-kim="${k}" aria-label="${esc(g.ad)}, kim yapacak: ${KIM[g.kim]||"seçilmedi"}">${KIM[g.kim]||KIM[0]}</button></div></div>`}).join("")+
    `<button type="button" class="ekle" id="e-${esc(b.id)}" data-ekle="${esc(b.id)}">+ İş ekle</button>${b.not?`<p class="not" style="margin-top:16px">${esc(b.not)}</p>`:""}</div></section>`}).join("")||
    `<section class="bos"><div class="w"><h2>${hazir?"Henüz iş başlığı yok":"Liste yükleniyor"}</h2><p>${hazir?"Alttaki düğmeden ilk başlığı ekleyin.":""}</p></div></section>`;
  if(od&&document.activeElement===document.body)$(od)?.focus({preventScroll:true});
  $("kayit").textContent=yazi||"Dokun, işaretle. Bir işi düzenlemek için tarihine dokun.";
}
async function kayit(f){
  if(!db){yazi="Ortak listeye bağlanılamadı. Sayfayı yenileyip tekrar dene.";ciz();return false}
  try{await f();yazi="";return true}
  catch(e){yazi=e?.code==="permission-denied"?"Bu hesabın listeyi değiştirme izni yok. Firebase kurallarını kontrol et.":"Değişiklik kaydedilemedi. İnterneti kontrol edip tekrar dene.";ciz();return false}
}
const gorev=k=>G.find(g=>g.id===k),govde=({id,...d})=>d;
$("liste").addEventListener("change",e=>{const k=e.target.dataset.bit;if(k){const v=e.target.checked;kayit(()=>db.doc("gorevler/"+k).update({bitti:v,bitiren:v?ben():0,bitis:v?Date.now():0})).then(o=>{if(!o)ciz()})}});
$("liste").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.kim){const g=gorev(d.kim);if(g)kayit(()=>db.doc("gorevler/"+d.kim).update({kim:((g.kim||0)+1)%4}))}
  else if(d.is)isAc(d.is);else if(d.ekle)isAc(null,d.ekle);else if(d.bas)basAc(d.bas)});

let acik=null;
const emin=(b,ilk)=>{b.classList.remove("emin");b.textContent=ilk};
function isAc(k,b,v){
  const g=v||(k?gorev(k):{baslik:b});if(!g)return;acik={tip:"is",k:k||null,b,konu:v?.konu};
  $("fi-b").textContent=k?"İşi düzenle":"Yeni iş";$("i-baslik").innerHTML=B.map(x=>`<option value="${esc(x.id)}">${esc(x.ad)}</option>`).join("");
  $("i-ad").value=g.ad||"";$("i-olcut").value=g.olcut||"";$("i-tarih").value=g.tarih||"";$("i-baslik").value=g.baslik;$("i-kim").value=g.kim||0;
  $("i-s").hidden=!k;$("i-s").style.display=k?"":"none";$("i-h").hidden=true;emin($("i-sil"),"İşi sil");if(!$("fi").open)$("fi").showModal();
}
const isDeg=()=>({ad:$("i-ad").value.trim(),olcut:$("i-olcut").value.trim(),tarih:$("i-tarih").value,baslik:$("i-baslik").value,kim:+$("i-kim").value});
const basDeg=()=>({ad:$("b-ad").value.trim(),not:$("b-not").value.trim(),simge:$("b-simge").value});
function basAc(k,v){
  const b=v||(k?B.find(x=>x.id===k):{simge:"kup"});if(!b)return;acik={tip:"bas",k:k||null};
  $("fb-b").textContent=k?"Başlığı düzenle":"Yeni iş başlığı";$("b-ad").value=b.ad||"";$("b-not").value=b.not||"";$("b-simge").value=SIM[b.simge]?b.simge:"kup";
  $("b-s").style.display=k?"":"none";$("b-yukari").disabled=B[0]?.id===k;$("b-h").hidden=true;emin($("b-sil"),"Başlığı sil");if(!$("fb").open)$("fb").showModal();
}
const kapat=()=>{for(const i of["fi","fb","fy","ft"])if($(i).open)$(i).close()};
for(const i of["fi","fb"])$(i).addEventListener("close",()=>acik=null);
document.querySelectorAll("[data-kapat]").forEach(b=>b.onclick=kapat);
const ben=()=>({akif:1,batu:2})[document.documentElement.dataset.kisi]||0;
let mesgul=false;
async function kaydet(f,h){if(mesgul)return;mesgul=true;const o=await kayit(f);mesgul=false;if(o)kapat();else{$(h).textContent=yazi;$(h).hidden=false}}
$("f-is").onsubmit=e=>{e.preventDefault();const v=isDeg(),k=acik?.k,konu=acik?.konu;if(!v.ad)return;
  kaydet(()=>k?db.doc("gorevler/"+k).update(v):db.collection("gorevler").doc().set({...v,bitti:false,yazan:ben(),sira:Date.now()}),"i-h").then(()=>{if(konu&&!$("fi").open)kayit(()=>db.doc("konular/"+konu).update({iste:true}))})};
$("f-bas").onsubmit=e=>{e.preventDefault();const v=basDeg(),k=acik?.k;if(!v.ad)return;
  kaydet(()=>k?db.doc("basliklar/"+k).update(v):db.collection("basliklar").doc().set({...v,sira:Date.now()}),"b-h")};
$("yeni").onclick=()=>basAc(null);
$("b-yukari").onclick=()=>{const i=B.findIndex(b=>b.id===acik?.k);if(i<1)return;const a=B[i],u=B[i-1],x=a.sira||0,y=u.sira||0;
  kaydet(async()=>{await db.doc("basliklar/"+a.id).update({sira:y===x?y-1:y});await db.doc("basliklar/"+u.id).update({sira:x})},"b-h")};
let sure=0,don=null;
function geri(m,f){$("g-y").textContent=m;don=f;$("geri").hidden=false;clearTimeout(sure);sure=setTimeout(()=>$("geri").hidden=true,9000)}
$("g-b").onclick=()=>{$("geri").hidden=true;if(don)kayit(don);don=null};
$("i-sil").onclick=async e=>{const b=e.currentTarget;if(!b.classList.contains("emin")){b.classList.add("emin");b.textContent="Silinsin mi?";return}
  const g=gorev(acik?.k);if(!g)return kapat();const v=govde(g);await kaydet(()=>db.doc("gorevler/"+g.id).delete(),"i-h");
  if(!$("fi").open)geri("İş silindi",()=>db.doc("gorevler/"+g.id).set(v))};
$("b-sil").onclick=async e=>{const b=e.currentTarget,x=B.find(y=>y.id===acik?.k);if(!x)return kapat();const L=isler(x.id);
  if(!b.classList.contains("emin")){b.classList.add("emin");b.textContent=L.length?L.length+" işle silinsin mi?":"Silinsin mi?";return}
  const v=govde(x),K=L.map(g=>[g.id,govde(g)]);
  await kaydet(async()=>{for(const[k]of K)await db.doc("gorevler/"+k).delete();await db.doc("basliklar/"+x.id).delete()},"b-h");
  if(!$("fb").open)geri("Başlık silindi",async()=>{await db.doc("basliklar/"+x.id).set(v);for(const[k,d]of K)await db.doc("gorevler/"+k).set(d)})};

const AD={akif:"Akif",batu:"Batu"},kok=document.documentElement;let ayar=null,eski=null;
function kisi(k){if(!AD[k])return;kok.dataset.kisi=k;$("ben").textContent=AD[k];$("ben").setAttribute("aria-label",AD[k]+", ayarlar");try{localStorage.setItem("baki-kisi",k)}catch{}}
try{eski=localStorage.getItem("baki-kisi")}catch{}
kisi(eski);
// Kim olduğu giriş yapılan e-postadan anlaşılır: batu ile başlayan Batu, diğeri Akif.
const kimMi=e=>/^batu|\+batu/i.test(e||"")?"batu":"akif";
// WhatsApp numaraları sadece Firebase'de durur: ayarlar/ortak {tel1: Akif, tel2: Batu}
let TEL={};
const telDuz=t=>{let n=String(t||"").replace(/\D/g,"").replace(/^00/,"");if(/^0?5\d{9}$/.test(n))n="90"+n.replace(/^0/,"");return n};
const telAc=h=>{$("t-1").value=TEL.tel1?"+"+TEL.tel1:"";$("t-2").value=TEL.tel2?"+"+TEL.tel2:"";$("t-h").textContent=h||"";$("t-h").hidden=!h;if(!$("ft").open)$("ft").showModal()};
$("ben").onclick=()=>telAc();
$("f-tel").onsubmit=e=>{e.preventDefault();const tel1=telDuz($("t-1").value),tel2=telDuz($("t-2").value);
  if([tel1,tel2].some(t=>t&&!/^[1-9]\d{9,14}$/.test(t))){$("t-h").textContent="Numara eksik ya da hatalı görünüyor. Örnek: 05xx xxx xx xx";$("t-h").hidden=false;return}
  kaydet(()=>db.doc("ayarlar/ortak").birlestir({tel1,tel2}),"t-h")};
ciz();

// Konuşalım: fikir, soru ve kararlar
const TUR={fikir:"Fikir",soru:"Soru",karar:"Karar"},CEV={olur:"Olur",olmaz:"Olmaz",konusalim:"Konuşalım"};
const gunu=z=>{const d=new Date(z||0);return z?d.getDate()+" "+AY[d.getMonth()]:""};
function konuCiz(){
  const m=ben(),oteki=KIM[3-m]||"Diğeri",S=[...K].sort((a,b)=>(b.zaman||0)-(a.zaman||0)),acikMi=k=>!k.cevap||k.cevap==="konusalim";
  const bekle=S.filter(k=>!k.cevap&&k.yazan!==m),benim=S.filter(k=>!k.cevap&&k.yazan===m),konus=S.filter(k=>k.cevap==="konusalim"),olur=S.filter(k=>k.cevap==="olur"),olmaz=S.filter(k=>k.cevap==="olmaz");
  $("rozet").textContent=bekle.length;$("rozet").hidden=!bekle.length;
  const od=document.activeElement?.id,yarim={};document.querySelectorAll("[data-not]").forEach(e=>{if(e.value)yarim[e.dataset.not]=e.value});
  const tel=TEL["tel"+(3-m)]||"";
  const kart=k=>{const i=esc(k.id),cevapla=acikMi(k)&&(k.yazan!==m||k.cevap==="konusalim");
    const wa="https://wa.me/"+tel+"?text="+encodeURIComponent("BAKİ, "+(TUR[k.tur]||"Fikir").toLowerCase()+": "+k.metin+"\n"+location.origin+location.pathname);
    return `<article class="ko"><p class="k1"><i class="${k.yazan===2?"b":k.yazan?"":"c"}"></i>${KIM[k.yazan]&&k.yazan?KIM[k.yazan]:"Claude"}, ${TUR[k.tur]||"Fikir"}, ${gunu(k.zaman)}</p><p class="k2">${esc(k.metin)}</p>`+
      (k.cevap?`<p class="k3"><b>${CEV[k.cevap]||""}</b>${k.cevaplayan?", "+(KIM[k.cevaplayan]||""):""}${k.gerekce?": "+esc(k.gerekce):""}</p>`:"")+
      (cevapla?`<input data-not="${i}" id="n-${i}" maxlength="300" autocomplete="off" aria-label="Cevabın" placeholder="Cevabın (boş kalabilir)">`:"")+`<div class="cev">`+
      (cevapla?Object.entries(CEV).filter(([c])=>c!==k.cevap).map(([c,a])=>`<button type="button"${c==="olur"?' class="ana"':""} id="v-${c}-${i}" data-cev="${c}" data-ko="${i}">${a}</button>`).join(""):"")+
      (acikMi(k)&&k.yazan===m?`${tel?`<a href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp'tan haber ver</a>`:`<button type="button" id="w-${i}" data-tel="1" data-ko="${i}">WhatsApp'tan haber ver</button>`}`:"")+
      (k.cevap==="olur"&&!k.iste?`<button type="button" class="ana" id="i-${i}" data-ise="${i}">İşe çevir</button>`:"")+
      (cevapla&&k.yazan!==m?"":`<button type="button" id="x-${i}" data-xko="${i}">Sil</button>`)+`</div></article>`};
  const bol=(a,L)=>L.length?`<h3>${a}</h3>`+L.map(kart).join(""):"";
  $("konular").innerHTML=(bol("Cevabını bekliyor",bekle)+bol(oteki+" cevaplayacak",benim)+bol("Konuşulacaklar",konus)+bol("Kararlar",olur)+(olmaz.length?`<details${$("olm")?.open?" open":""} id="olm"><summary>Olmayanlar (${olmaz.length})</summary>${olmaz.map(kart).join("")}</details>`:""))||`<p class="sus">Henüz bir şey yok. Yazdığın fikri ${esc(oteki)} burada tek dokunuşla cevaplar, kabul edilenler Kararlar'da kalır.</p>`;
  document.querySelectorAll("[data-not]").forEach(e=>{if(yarim[e.dataset.not])e.value=yarim[e.dataset.not]});
  if(od&&document.activeElement===document.body)$(od)?.focus({preventScroll:true});
}
$("f-kon").onsubmit=async e=>{e.preventDefault();const metin=$("k-metin").value.trim();if(!metin||mesgul)return;mesgul=true;
  const o=await kayit(()=>db.collection("konular").doc().set({metin,tur:new FormData(e.target).get("tur"),yazan:ben(),zaman:Date.now(),cevap:""}));mesgul=false;
  $("k-h").hidden=o;$("k-h").textContent=o?"":yazi;if(o)$("k-metin").value=""};
$("konular").addEventListener("click",e=>{const d=e.target.closest("button")?.dataset;if(!d)return;
  if(d.tel)return telAc("Önce "+(KIM[3-ben()]||"diğerinin")+" için numara yaz.");
  const k=K.find(x=>x.id===(d.ko||d.ise||d.xko));if(!k)return;
  if(d.cev){const g=$("n-"+k.id)?.value.trim()||"";if($("n-"+k.id))$("n-"+k.id).value="";kayit(()=>db.doc("konular/"+k.id).update({cevap:d.cev,cevaplayan:ben(),gerekce:g||k.gerekce||"",cevapZaman:Date.now()}))}
  else if(d.ise){if(!B.length)return sekme("is");isAc(null,B[0].id,{ad:String(k.metin).slice(0,80),baslik:B[0].id,konu:k.id})}
  else{const v=govde(k);kayit(()=>db.doc("konular/"+k.id).delete()).then(o=>o&&geri("Silindi",()=>db.doc("konular/"+k.id).set(v)))}});
function sekme(a){document.body.dataset.sekme=a;for(const x of["is","kon"])x===a?$("s-"+x).setAttribute("aria-current","page"):$("s-"+x).removeAttribute("aria-current");scrollTo(0,0)}
$("s-is").onclick=()=>sekme("is");$("s-kon").onclick=()=>sekme("kon");

// Sen yokken: son girişten beri diğerinin yaptıkları
let once=0,gelen={};
function ozet(){
  const m=ben(),o=3-m,e=$("yok");if(!once||!m||!gelen.gorevler||!gelen.konular){e.hidden=true;return}
  const b=G.filter(g=>g.bitti&&g.bitiren===o&&g.bitis>once).length,y=G.filter(g=>g.yazan===o&&g.sira>once).length,k=K.filter(x=>x.yazan===o&&x.zaman>once).length,c=K.filter(x=>x.yazan===m&&x.cevaplayan===o&&x.cevapZaman>once).length;
  const L=[b&&b+" iş bitirdi",y&&y+" iş ekledi",k&&k+" şey yazdı",c&&c+" cevap verdi"].filter(Boolean);
  e.hidden=!L.length;e.textContent="Sen yokken "+KIM[o]+" "+L.join(", ")+".";
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&db)uzaktan();if(document.hidden&&ayar&&ben())ayar.birlestir({son:Date.now()}).catch(()=>{})});
const kapi=m=>{$("kapi").hidden=false;$("g-h").textContent=m||""};
const HATA={"auth/wrong-password":"Parola yanlış.","auth/invalid-login-credentials":"Parola yanlış.","auth/missing-password":"Parolanı yaz.","auth/operation-not-allowed":"Firebase'de Email/Password girişi kapalı.","auth/invalid-credential":"Parola yanlış.","auth/too-many-requests":"Çok fazla deneme oldu. Biraz bekleyip tekrar dene.","auth/network-request-failed":"İnternet bağlantısı yok gibi görünüyor.","auth/user-disabled":"Bu hesap kapatılmış.","auth/user-not-found":"Bu kişi Firebase'de eklenmemiş."};
const hata=e=>HATA[e?.code]||"Giriş olmadı. Hata: "+(e?.code||e?.message||"bilinmiyor");
const YOL=/^(basliklar|gorevler|konular)\/[A-Za-z0-9_-]{1,60}$/;
function denetle(x){
  const L=x?.islemler;
  if(typeof x?.id!=="string"||!/^[A-Za-z0-9_-]{3,60}$/.test(x.id)||!Array.isArray(L)||!L.length||L.length>300)return false;
  return L.every(o=>o&&YOL.test(o.path)&&(o.op==="delete"||(["set","update"].includes(o.op)&&o.data&&typeof o.data==="object"&&!Array.isArray(o.data))));
}
async function uzaktan(){
  try{const x=await(await fetch("claude/degisiklik.json?"+Date.now(),{cache:"no-store"})).json();if(x.id&&denetle(x))await db.uygula(x.id,x.islemler)}catch(e){console.warn("Uzak değişiklik uygulanamadı",e)}
}
$("m-yap").onclick=()=>{$("y-m").value="";$("y-h").hidden=true;$("fy").showModal()};
$("f-yap").onsubmit=async e=>{e.preventDefault();const h=m=>{$("y-h").textContent=m;$("y-h").hidden=false};let x;
  try{x=JSON.parse($("y-m").value)}catch{return h("Metin eksik ya da bozuk. Baştan sona kopyaladığından emin ol.")}
  if(!denetle(x))return h("Bu metin BAKİ listesine ait değil.");
  try{if(await db.uygula(x.id,x.islemler))kapat();else h("Bu değişiklik daha önce uygulanmış.")}catch{h("Uygulanamadı. İnterneti kontrol edip tekrar dene.")}};
$("m-kop").onclick=async()=>{
  const m=B.map(b=>b.ad+" ["+b.id+"]\n"+isler(b.id).map(g=>(g.bitti?"[x] ":"[ ] ")+g.ad+" | "+(g.tarih||"tarih yok")+" | "+(g.kim?KIM[g.kim]:"kim belli değil")+" ["+g.id+"]").join("\n")).join("\n\n")+(K.length?"\n\nKonuşalım\n"+K.map(k=>(KIM[k.yazan]||"?")+", "+(TUR[k.tur]||"")+": "+k.metin+(k.cevap?" => "+CEV[k.cevap]+(k.gerekce?" ("+k.gerekce+")":""):" => cevap yok")+" ["+k.id+"]").join("\n"):"");
  try{await navigator.clipboard.writeText(m);$("m-kop").textContent="Kopyalandı"}catch{$("m-kop").textContent="Kopyalanamadı"}setTimeout(()=>$("m-kop").textContent="Listeyi kopyala",2500)};

if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
if(!ayarlar.apiKey)kapi("Firebase bilgileri henüz eklenmedi.");
else{
  const v=baslat(ayarlar);let kes=[];kapi("Açılıyor");
  // Firebase e-posta ister; kişisel adres yerine projenin kendi adıyla sabit adres kullanılır.
  const secili=()=>new FormData($("f-gir")).get("kim"),adres=k=>k+"@baki-takip.firebaseapp.com";
  const sec=()=>{$("g-e").value=secili()||"";$("g-l").firstChild.data=AD[secili()]?AD[secili()]+" için parola":"Parola"};
  document.querySelectorAll("[name=kim]").forEach(x=>{x.checked=x.value===eski;x.onchange=()=>{sec();$("g-h").textContent="";$("g-p").value="";$("g-p").focus()}});sec();
  $("f-gir").onsubmit=async e=>{e.preventDefault();$("g-h").textContent="Giriş yapılıyor";try{await v.giris(adres(secili()),$("g-p").value);$("g-p").value=""}catch(x){$("g-h").textContent=hata(x)}};
  $("m-cik").onclick=()=>v.cikis();
  v.kullanici(async u=>{
    kes.forEach(f=>f());kes=[];kapat();
    if(!u){db=null;ayar=null;B=[];G=[];K=[];TEL={};once=0;gelen={};konuCiz();ozet();sekme("is");hazir=false;yazi="";ciz();$("f-gir").hidden=false;kapi();return}
    db=v;kisi(kimMi(u.email));$("kapi").hidden=true;$("f-gir").hidden=true;
    const gel={},gec=setTimeout(()=>{yazi=B.length?"Son kaydedilen liste görünüyor, güncel olmayabilir.":"Liste henüz açılamadı. İnterneti kontrol et.";ciz()},10000);
    const dinle=(ad,yaz)=>kes.push(db.collection(ad).onSnapshot(s=>{
      if(s.metadata.fromCache&&!s.docs.length)return;
      yaz(s.docs.map(d=>({...d.data(),id:d.id})));if(!s.metadata.fromCache)gel[ad]=1;
      if(gel.basliklar&&gel.gorevler&&!hazir){clearTimeout(gec);yazi="";hazir=true}
      if(hazir&&/^(Son|Liste)/.test(yazi))yazi="";
      ciz()},e=>{clearTimeout(gec);yazi=e?.code==="permission-denied"?"Bu hesabın listeyi görme izni yok. Firebase kurallarını kontrol et.":"Ortak listeyle bağlantı koptu. Sayfayı yenile.";ciz()}));
    dinle("basliklar",x=>B=x);dinle("gorevler",x=>{G=x;gelen.gorevler=1;ozet()});dinle("konular",x=>{K=x;gelen.konular=1;konuCiz();ozet()});
    dinle("ayarlar",x=>{TEL=x.find(y=>y.id==="ortak")||{};konuCiz()});
    ayar=db.doc("kisiler/"+u.uid);
    try{const s=await ayar.get(),x=s.exists?s.data():{};once=x.son||0;konuCiz();ozet();ayar.birlestir({son:Date.now()}).catch(()=>{})}catch{}
    uzaktan();
  });
}
