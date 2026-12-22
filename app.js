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

// Kapalı duran başlıklar: hangileri açık, sadece bu telefonda hatırlanır
let ACIK=new Set();try{ACIK=new Set(JSON.parse(localStorage.getItem("baki-acik"))||[])}catch{}
const gunEkle=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const BEK=["","Akif bekleniyor","Batu bekleniyor","Dükkân bekleniyor"];
// Bir işin satırı. p: aynı iş iki yerde görünebildiği için kimlik öneki
function satir(g,p=""){const k=esc(g.id),gun=bugun(),gc=!g.bitti&&g.tarih&&g.tarih<=gun,bk=!g.bitti&&BEK[g.bekle];
  return `<div class="is${g.bitti?" ok":""}"><label><input type="checkbox" id="${p}c-${k}" data-bit="${k}"${g.bitti?" checked":""}><span><b>${esc(g.ad)}</b>${bk?`<em>${bk}</em>`:""}${g.olcut?`<small>${esc(g.olcut)}</small>`:""}</span></label><div class="sag"><button type="button" class="gun${gc?" gec":""}" id="${p}g-${k}" data-is="${k}" aria-label="${esc(g.ad)}, düzenle">${!g.bitti&&g.tarih===gun?"Bugün":!g.bitti&&g.tarih===gunEkle(1)?"Yarın":tr(g.tarih)+(gc?", gecikti":"")}</button><button type="button" id="${p}k-${k}" data-kim="${k}" aria-label="${esc(g.ad)}, kim yapacak: ${KIM[g.kim]||"seçilmedi"}">${KIM[g.kim]||KIM[0]}</button></div>${gc?`<div class="er"><span>Ertele</span><button type="button" id="${p}e1-${k}" data-ert="1" data-ek="${k}">Yarına</button><button type="button" id="${p}e7-${k}" data-ert="7" data-ek="${k}">Haftaya</button></div>`:""}</div>`}
const basIci=(b,L)=>L.map(g=>satir(g)).join("")+`<button type="button" class="ekle" id="e-${esc(b.id)}" data-ekle="${esc(b.id)}">+ İş ekle</button>${b.not?`<p class="not" style="margin-top:16px">${esc(b.not)}</p>`:""}<button type="button" class="kal" id="d-${esc(b.id)}" data-bas="${esc(b.id)}">Başlığı düzenle</button>`;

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
  const P=projeAcik()?PR:[],bagli=new Set(P.map(p=>p.baslik)),B2=B.filter(b=>!bagli.has(b.id)),m=ben(),yarin=gunEkle(1);
  const yakin=T.filter(x=>!x.bitti&&((x.tarih&&x.tarih<=yarin)||(m&&x.bekle===m))).sort((x,y)=>(y.bekle===m)-(x.bekle===m)||(x.tarih||"9999").localeCompare(y.tarih||"9999")).slice(0,5);
  $("liste").innerHTML=P.filter(p=>p.asama<3).slice(0,2).map(projeKart).join("")+
    (yakin.length?`<section class="a1 yk"><div class="w"><h2>Bugün ve yakında</h2>${yakin.map(g=>satir(g,"y")).join("")}</div></section>`:"")+
    (B2.length?`<section class="a1 bt0"><div class="w"><h2>Bütün işler</h2></div></section>`:"")+
    B2.map((b,i)=>{const L=isler(b.id),ac=ACIK.has(b.id),k=esc(b.id),kl=L.filter(x=>!x.bitti).length;
    return `<section class="kap ${ac?"a"+(i%2+2):"a1"}"><div class="w"><button type="button" class="kp" id="o-${k}" data-ac="${k}" aria-expanded="${ac}"><span>${esc(b.ad)}</span><small>${L.length?kl?kl+" iş kaldı":"hepsi bitti":"iş yok"}</small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ac?"M5 15l7-7 7 7":"M5 9l7 7 7-7"}"/></svg></button>`+
    (ac?basIci(b,L):"")+`</div></section>`}).join("")+(B2.length?`<section class="a1 son"></section>`:"")||
    `<section class="bos"><div class="w"><h2>${hazir?"Henüz iş başlığı yok":"Liste yükleniyor"}</h2><p>${hazir?"Alttaki düğmeden ilk başlığı ekleyin.":""}</p></div></section>`;
  projeCiz();ustCiz();yolCiz();
  if(od&&document.activeElement===document.body)$(od)?.focus({preventScroll:true});
  $("kayit").textContent=yazi||"Dokun, işaretle. Bir işi düzenlemek için tarihine dokun.";
}
async function kayit(f){
  if(!db){yazi="Ortak listeye bağlanılamadı. Sayfayı yenileyip tekrar dene.";ciz();return false}
  try{await f();yazi="";return true}
  catch(e){yazi=e?.code==="permission-denied"?"Bu hesabın listeyi değiştirme izni yok. Firebase kurallarını kontrol et.":"Değişiklik kaydedilemedi. İnterneti kontrol edip tekrar dene.";ciz();return false}
}
const gorev=k=>G.find(g=>g.id===k),govde=({id,...d})=>d;
for(const yer of["liste","proje"]){
$(yer).addEventListener("change",e=>{const k=e.target.dataset.bit;if(k){const v=e.target.checked;kayit(()=>db.doc("gorevler/"+k).update({bitti:v,bitiren:v?ben():0,bitis:v?Date.now():0})).then(o=>{if(!o)ciz()})}});
$(yer).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.kim){const g=gorev(d.kim);if(g)kayit(()=>db.doc("gorevler/"+d.kim).update({kim:((g.kim||0)+1)%4}))}
  else if(d.ac){ACIK.has(d.ac)?ACIK.delete(d.ac):ACIK.add(d.ac);try{localStorage.setItem("baki-acik",JSON.stringify([...ACIK]))}catch{}ciz()}
  else if(d.ert)ertele(d.ek,+d.ert);
  else if(d.is)isAc(d.is);else if(d.ekle)isAc(null,d.ekle);else if(d.bas)basAc(d.bas);else projeTik(d,b)});
}

let acik=null;
const emin=(b,ilk)=>{b.classList.remove("emin");b.textContent=ilk};
function isAc(k,b,v){
  const g=v||(k?gorev(k):{baslik:b});if(!g)return;acik={tip:"is",k:k||null,b,konu:v?.konu,bul:v?.bul};
  $("fi-b").textContent=k?"İşi düzenle":"Yeni iş";$("i-baslik").innerHTML=B.map(x=>`<option value="${esc(x.id)}">${esc(x.ad)}</option>`).join("");
  $("i-ad").value=g.ad||"";$("i-olcut").value=g.olcut||"";$("i-tarih").value=g.tarih||"";$("i-baslik").value=g.baslik;$("i-kim").value=g.kim||0;$("i-bekle").value=g.bekle||0;
  $("i-s").hidden=!k;$("i-s").style.display=k?"":"none";$("i-h").hidden=true;emin($("i-sil"),"İşi sil");if(!$("fi").open)$("fi").showModal();
}
const isDeg=()=>({ad:$("i-ad").value.trim(),olcut:$("i-olcut").value.trim(),tarih:$("i-tarih").value,baslik:$("i-baslik").value,kim:+$("i-kim").value,bekle:+$("i-bekle").value});
const basDeg=()=>({ad:$("b-ad").value.trim(),not:$("b-not").value.trim(),simge:$("b-simge").value});
function basAc(k,v){
  const b=v||(k?B.find(x=>x.id===k):{simge:"kup"});if(!b)return;acik={tip:"bas",k:k||null};
  $("fb-b").textContent=k?"Başlığı düzenle":"Yeni iş başlığı";$("b-ad").value=b.ad||"";$("b-not").value=b.not||"";$("b-simge").value=SIM[b.simge]?b.simge:"kup";
  $("b-s").style.display=k?"":"none";$("b-yukari").disabled=B[0]?.id===k;$("b-h").hidden=true;emin($("b-sil"),"Başlığı sil");if(!$("fb").open)$("fb").showModal();
}
const kapat=()=>{for(const i of["fi","fb","fy","ft","fp","fs","fk","fh","fn","fa","fo","fl"])if($(i).open)$(i).close()};
for(const i of["fi","fb"])$(i).addEventListener("close",()=>acik=null);
document.querySelectorAll("[data-kapat]").forEach(b=>b.onclick=kapat);
const ben=()=>({akif:1,batu:2})[document.documentElement.dataset.kisi]||0;
let mesgul=false;
async function kaydet(f,h){if(mesgul)return;mesgul=true;const o=await kayit(f);mesgul=false;if(o)kapat();else{$(h).textContent=yazi;$(h).hidden=false}}
$("f-is").onsubmit=e=>{e.preventDefault();const v=isDeg(),k=acik?.k,konu=acik?.konu,bul=acik?.bul;if(!v.ad)return;
  kaydet(()=>k?db.doc("gorevler/"+k).update(v):db.collection("gorevler").doc().set({...v,bitti:false,yazan:ben(),sira:Date.now()}),"i-h").then(()=>{if(konu&&!$("fi").open)kayit(()=>db.doc("konular/"+konu).update({iste:true}));if(bul&&!$("fi").open)kayit(()=>db.doc("bulusma/"+bul).update({ok:true,okz:Date.now()}))})};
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

// Konuşalım: fikir, soru ve kararlar
const TUR={fikir:"Fikir",soru:"Soru",karar:"Karar"},CEV={olur:"Olur",olmaz:"Olmaz",konusalim:"Konuşalım"};
const gunu=z=>{const d=new Date(z||0);return z?d.getDate()+" "+AY[d.getMonth()]:""};
function konuCiz(){
  const m=ben(),oteki=KIM[3-m]||"Diğeri",S=[...K].sort((a,b)=>(b.zaman||0)-(a.zaman||0)),acikMi=k=>!k.cevap||k.cevap==="konusalim";
  const bekle=S.filter(k=>!k.cevap&&k.yazan!==m),benim=S.filter(k=>!k.cevap&&k.yazan===m),konus=S.filter(k=>k.cevap==="konusalim"),olur=S.filter(k=>k.cevap==="olur"),olmaz=S.filter(k=>k.cevap==="olmaz");
  rozet();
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
function sekme(a){if(a==="pro"&&!projeAcik())a="is";document.body.dataset.sekme=a;for(const x of["is","pro","kon"])x===a?$("s-"+x).setAttribute("aria-current","page"):$("s-"+x).removeAttribute("aria-current");scrollTo(0,0);sohbetBak()}
$("s-is").onclick=()=>sekme("is");$("s-kon").onclick=()=>sekme("kon");$("s-pro").onclick=()=>{ACP=null;projeCiz();sekme("pro")};

// Projeler: her müşteri işi için ayrı sayfa. İşlerdeki "Projeleri aç" yazısına basılınca iki kişide de açılır ve açık kalır.
let PR=[],ACP=null;
const projeAcik=()=>TEL.projeler===true;
const ASAMA=["Bilgi toplanıyor","Yapılıyor","Denemede","Teslim edildi"];
const kalan=t=>{if(!t)return null;const[y,m,d]=t.split("-").map(Number),n=new Date();return Math.round((new Date(y,m-1,d)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5)};
const kalanYazi=t=>{const k=kalan(t);return k===null?"teslim günü yok":k>0?k+" gün kaldı":k===0?"teslim bugün":-k+" gün geçti"};
const sorular=p=>Object.entries(p.sorular||{}).filter(([,s])=>s&&!s.sil).sort((a,b)=>(a[1].n||0)-(b[1].n||0));
const projeKart=(p,i=0)=>{const s=sorular(p).filter(([,x])=>!x.c).length;return `<button type="button" class="pk p${i%2}" id="pk-${esc(p.id)}" data-pro="${esc(p.id)}"><span class="w"><span><b>${esc(p.ad)}</b>${ASAMA[p.asama]||ASAMA[0]}, ${kalanYazi(p.teslim)}${s?`<br>${s} soru sorulacak`:""}</span><svg viewBox="0 0 92 92" aria-hidden="true">${(SIM[p.simge]||SIM.dukkan)[1]}</svg></span></button>`};
function projeCiz(){
  const ac=projeAcik();document.body.classList.toggle("pro-var",ac);$("s-pro").hidden=!ac;$("m-pro").hidden=ac;
  PR.sort((x,y)=>(x.sira||0)-(y.sira||0));const p=PR.find(x=>x.id===ACP),od=document.activeElement?.id;
  if(!p){$("proje").innerHTML=`<section class="a1 pbas"><div class="w"><h2>Projeler</h2></div></section>${PR.map(projeKart).join("")}<section class="a1"><div class="w"><button type="button" class="ekle" id="p-yeni" data-yenipro="1">+ Yeni proje</button><p class="not" style="margin-top:20px">Yeni projede sorular ve iş listesi hazır gelir. Sadece adını ve teslim gününü yazın.</p></div></section>`}
  else{const S=sorular(p),b=B.find(x=>x.id===p.baslik),L=b?isler(b.id):[],k=kalan(p.teslim),lk=/^https:\/\//.test(p.link||"")?p.link:"";
  $("proje").innerHTML=`<section class="ph"><div class="w"><button type="button" class="kal" id="p-geri" data-progeri="1">Projeler</button><div class="pu"><div><h2>${esc(p.ad)}</h2><p>${p.teslim?"Teslim "+tr(p.teslim):"Teslim günü yok"}</p></div>${k===null||p.asama===3?"":`<div class="kg">${Math.abs(k)}<small>${k<0?"gün geçti":k?"gün kaldı":"teslim bugün"}</small></div>`}</div><div class="ad">${ASAMA.map((a,i)=>`<button type="button" id="as-${i}" data-asama="${i}" class="${i<=(p.asama||0)?"v":""}"${i===(p.asama||0)?' aria-current="step"':""}>${a}</button>`).join("")}</div></div></section>
  <section class="a1"><div class="w">${kaldikKutu(p.id)}<h2 class="k">Sorulacaklar</h2>${S.map(([i,s])=>`<div class="so"><div><b>${esc(s.s)}</b>${s.c?`<p>${esc(s.c)}</p>`:""}</div><button type="button" id="so-${esc(i)}" data-soru="${esc(i)}">${s.c?"Değiştir":"Cevabı yaz"}</button></div>`).join("")}
  <div class="cev">${S.some(([,s])=>!s.c)?`<button type="button" class="ana" id="p-kop" data-kopya="1">Soruları kopyala</button>`:""}<button type="button" id="p-soru" data-yenisoru="1">+ Soru ekle</button></div>
  <h2 class="k">İşler</h2>${b?basIci(b,L):`<p class="sus">Bu projenin iş başlığı silinmiş.</p>`}
  <h2 class="k">Bağlantı ve not</h2><div class="so"><div><b>Deneme sayfası</b>${lk?"":"<p>Henüz yok</p>"}</div>${lk?`<a href="${esc(lk)}" target="_blank" rel="noopener">Aç</a>`:""}</div>${p.not?`<p class="not">${esc(p.not)}</p>`:""}<p class="not">Dükkânın müşterilerinin adını ve telefonunu buraya yazmayın.</p>
  <button type="button" class="kal" id="p-duz" data-produz="1">Projeyi düzenle</button></div></section>`}
  if(od&&document.activeElement===document.body)$(od)?.focus({preventScroll:true});
}
function projeTik(d,b){
  if(d.kaldik)return kaldikAc(d.kaldik);
  if(d.pro){ACP=d.pro;projeCiz();return sekme("pro")}
  if(d.progeri){ACP=null;projeCiz();return scrollTo(0,0)}
  if(d.yenipro)return proAc();
  const p=PR.find(x=>x.id===ACP);if(!p)return;
  if(d.asama)kayit(()=>db.doc("projeler/"+p.id).update({asama:+d.asama}));
  else if(d.produz)proAc(p);
  else if(d.yenisoru)soruAc(p);
  else if(d.soru)soruAc(p,d.soru);
  else if(d.kopya){const m="Merhaba, sistemi hazırlarken birkaç şey sormam lazım:\n"+sorular(p).filter(([,s])=>!s.c).map(([,s],i)=>(i+1)+". "+s.s).join("\n");
    navigator.clipboard.writeText(m).then(()=>b.textContent="Kopyalandı",()=>b.textContent="Kopyalanamadı").then(()=>setTimeout(()=>projeCiz(),2000))}
}
const BERBER=["Kaç koltuk var?","Hangi saatlerde açık, hangi gün kapalı?","Randevusuz gelen nasıl alınıyor?","Hangi hizmetler var, ne kadar sürüyor?","Fiyatı ne olacak, ne zaman teslim?"];
const GENEL=["En çok ne uğraştırıyor?","Sistemi kaç kişi kullanacak?","Hangi saatlerde açık, hangi gün kapalı?","Fiyatı ne olacak, ne zaman teslim?"];
const soruYap=L=>Object.fromEntries(L.map((s,i)=>["s"+(i+1),{s,c:"",n:i+1}]));
$("m-pro").onclick=async()=>{const b=$("m-pro");b.disabled=true;b.textContent="Açılıyor";
  const L=[{op:"update",path:"ayarlar/ortak",data:{projeler:true}}];
  if(!PR.length){if(!B.some(x=>x.id==="berber"))L.push({op:"set",path:"basliklar/berber",data:{ad:"Berber sistemi",simge:"makas",not:"",sira:2000}});
    L.push({op:"set",path:"projeler/berber",data:{ad:"Berber randevu",teslim:"2026-12-30",asama:0,simge:"makas",baslik:"berber",sorular:soruYap(BERBER),link:"",not:"",sira:1000}})}
  const o=await kayit(()=>db.uygula("projeler-ac-"+Date.now(),L));b.disabled=false;b.textContent="Projeleri aç";if(o){ACP=null;TEL={...TEL,projeler:true};projeCiz();sekme("pro")}};
let duzPro=null,duzSoru=null;
function proAc(p){duzPro=p||null;$("fp-b").textContent=p?"Projeyi düzenle":"Yeni proje";$("p-ad").value=p?.ad||"";$("p-tes").value=p?.teslim||"";$("p-sim").innerHTML=$("b-simge").innerHTML;$("p-sim").value=p?.simge||"dukkan";$("p-link").value=p?.link||"";$("p-not").value=p?.not||"";
  $("p-ek").hidden=!p;$("p-h").hidden=true;emin($("p-sil"),"Projeyi sil");$("fp").showModal()}
$("f-pro").onsubmit=async e=>{e.preventDefault();const ad=$("p-ad").value.trim(),teslim=$("p-tes").value,simge=$("p-sim").value,link=$("p-link").value.trim(),not=$("p-not").value.trim();if(!ad)return;
  if(link&&!/^https:\/\//.test(link)){$("p-h").textContent="Bağlantı https:// ile başlamalı.";$("p-h").hidden=false;return}
  if(duzPro){const id=duzPro.id;return kaydet(()=>db.doc("projeler/"+id).update({ad,teslim,simge,link,not}),"p-h")}
  const z=Date.now(),id="p"+z,L=[{op:"set",path:"basliklar/"+id,data:{ad,simge,not:"",sira:z}},{op:"set",path:"projeler/"+id,data:{ad,teslim,simge,asama:0,baslik:id,sorular:soruYap(GENEL),link:"",not:"",sira:z}}];
  ["Dükkânla konuş","İlk sayfayı yap","Dükkânda dene","Teslim et"].forEach((a,i)=>L.push({op:"set",path:`gorevler/${id}-${i+1}`,data:{ad:a,olcut:"",tarih:i===3?teslim:"",baslik:id,kim:0,bitti:false,yazan:ben(),sira:i+1}}));
  await kaydet(()=>db.uygula("yeni-"+id,L),"p-h");if(!$("fp").open){ACP=id;projeCiz()}};
$("p-sil").onclick=async e=>{const b=e.currentTarget,p=duzPro;if(!p)return;if(!b.classList.contains("emin")){b.classList.add("emin");b.textContent="Silinsin mi?";return}
  const v=govde(p);await kaydet(()=>db.doc("projeler/"+p.id).delete(),"p-h");if(!$("fp").open){ACP=null;projeCiz();geri("Proje silindi, işleri duruyor",()=>db.doc("projeler/"+p.id).set(v))}};
function soruAc(p,i){const s=i?p.sorular[i]:{};duzSoru={p:p.id,i:i||"s"+Date.now(),n:s.n||Date.now()};$("fs-b").textContent=i?"Soru ve cevap":"Yeni soru";$("q-s").value=s.s||"";$("q-c").value=s.c||"";$("q-ek").hidden=!i;$("q-h").hidden=true;$("fs").showModal();if(i)$("q-c").focus()}
const soruYaz=x=>kaydet(()=>db.doc("projeler/"+duzSoru.p).birlestir({sorular:{[duzSoru.i]:x}}),"q-h");
$("f-soru").onsubmit=e=>{e.preventDefault();const s=$("q-s").value.trim();if(s)soruYaz({s,c:$("q-c").value.trim(),n:duzSoru.n,sil:false})};
$("q-sil").onclick=async()=>{const x=duzSoru;await soruYaz({sil:true});if(!$("fs").open)geri("Soru silindi",()=>db.doc("projeler/"+x.p).birlestir({sorular:{[x.i]:{sil:false}}}))};

// Nerede kaldık: işi bırakan tek cümle yazar, diğeri oradan devam eder. Eskiler Yol'da durur.
let N=[],HF=[],hafta=0,secHed=null,yolEski=false;
const proAd=i=>PR.find(p=>p.id===i)?.ad||"Genel";
const nezaman=z=>{const g=gunu(z),b=gunu(Date.now()),d=gunu(Date.now()-864e5);return (g===b?"bugün":g===d?"dün":g)+" "+saat(z)};
const kaldikYaz=n=>`<p class="kn">${esc(n.m)}</p><p class="kk"><i class="nk k${n.yazan}"></i>${KIM[n.yazan]||""}, ${nezaman(n.zaman)}</p>`;
const kaldikKutu=i=>{const n=N.find(x=>x.proje===i);return `<div class="kd"><h2 class="k">Nerede kaldık?</h2>${n?kaldikYaz(n):`<p class="sus" style="margin:0">Henüz not yok. İşi bırakırken tek cümle yaz.</p>`}<div class="cev"><button type="button" class="ana" id="kd-${esc(i)}" data-kaldik="${esc(i)}">Not bırak</button></div></div>`};
function kaldikAc(i){const P=projeAcik()?PR.filter(p=>p.asama<3||p.id===i):[];$("kd-p").innerHTML=`<option value="genel">Genel</option>`+P.map(p=>`<option value="${esc(p.id)}">${esc(p.ad)}</option>`).join("");$("kd-p").value=i;$("kd-m").value="";$("kd-h").hidden=true;$("fk").showModal();$("kd-m").focus()}
$("f-kal").onsubmit=e=>{e.preventDefault();const m=$("kd-m").value.trim(),proje=$("kd-p").value;if(m)kaydet(()=>db.collection("kaldik").doc().set({m,proje,yazan:ben(),zaman:Date.now()}),"kd-h")};

// Haftanın 3 hedefi: haftalar/{pazartesinin tarihi} {h:{1:{m,ok},2:..,3:..}}
const pzt=k=>{const d=new Date();return gunEkle(-((d.getDay()+6)%7)+7*k)};
const hedef=(k,i)=>HF.find(x=>x.id===pzt(k))?.h?.[i]||{};
function ustCiz(){
  const od=document.activeElement?.id,n=N[0],pz=new Date().getDay()===0||new Date().getDay()===6||hafta===1,bit=[1,2,3].filter(i=>hedef(hafta,i).m&&hedef(hafta,i).ok).length,say=[1,2,3].filter(i=>hedef(hafta,i).m).length;
  const son=pzt(hafta),p=son.split("-").map(Number),b=new Date(p[0],p[1]-1,p[2]+6),bt=b.getDate()+" "+AY[b.getMonth()];
  $("ust").innerHTML=!hazir?"":`<button type="button" class="ney" id="u-ne" data-ne="1"><span class="w">Şimdi ne yapayım?</span></button>${[0,1].includes(new Date().getDay())?`<button type="button" class="ozb" id="u-oz" data-oz="1"><span class="w">Haftanın özeti hazır</span></button>`:""}<section class="a1 us"><div class="w"><h2>Nerede kaldık?</h2>${n?`<p class="kp0">${esc(proAd(n.proje))}</p>${kaldikYaz(n)}`:`<p class="sus" style="margin:8px 0 0">İşi bırakırken tek cümle yaz, diğeriniz oradan devam etsin.</p>`}<div class="cev"><button type="button" class="ana" id="u-kal" data-kaldik="${esc(n?.proje||"genel")}">Not bırak</button></div></div></section>
  <section class="hf"><div class="w"><div class="hb"><h2>${hafta?"Gelecek hafta":"Bu haftanın 3 hedefi"}</h2><p>${tr(son)} - ${bt}${say?", "+bit+"/"+say+" tamam":""}</p></div>${[1,2,3].map(i=>{const h=hedef(hafta,i);return h.m?`<div class="hd${h.ok?" ok":""}"><input type="checkbox" id="h-${i}" data-hok="${i}"${h.ok?" checked":""} aria-label="${esc(h.m)}"><button type="button" id="hd-${i}" data-hed="${i}">${esc(h.m)}</button></div>`:`<div class="hd"><span class="hn">${i}</span><button type="button" class="bosh" id="hd-${i}" data-hed="${i}">Hedef yaz</button></div>`}).join("")}${pz?`<button type="button" class="kal" id="h-gec" data-hgec="1">${hafta?"Bu haftaya dön":"Gelecek haftayı seçin"}</button>`:""}</div></section>`;
  if(od&&document.activeElement===document.body)$(od)?.focus({preventScroll:true});
}
$("ust").addEventListener("click",e=>{const d=e.target.closest("button")?.dataset;if(!d)return;if(d.ne)return neAc();if(d.oz)return ozAc(new Date().getDay()===1?-1:0);if(d.kaldik)kaldikAc(d.kaldik);else if(d.hgec){hafta=1-hafta;ustCiz()}else if(d.hed){secHed={k:pzt(hafta),i:d.hed};const h=hedef(hafta,d.hed);$("hd-m").value=h.m||"";$("hd-ek").hidden=!h.m;$("hd-h").hidden=true;$("fh").showModal();$("hd-m").focus()}});
const hedYaz=x=>kaydet(()=>db.doc("haftalar/"+secHed.k).birlestir({h:{[secHed.i]:x}}),"hd-h");
$("ust").addEventListener("change",e=>{const i=e.target.dataset.hok;if(i){const ok=e.target.checked;kayit(()=>db.doc("haftalar/"+pzt(hafta)).birlestir({h:{[i]:{ok}}})).then(o=>{if(!o)ustCiz()})}});
$("f-hed").onsubmit=e=>{e.preventDefault();const m=$("hd-m").value.trim();if(m)hedYaz({m,ok:HF.find(x=>x.id===secHed.k)?.h?.[secHed.i]?.ok||false})};
$("hd-sil").onclick=()=>hedYaz({m:"",ok:false});

// Yol çizgisi: bitenler, bugün ve sıradakiler tek çizgide
function yolCiz(){
  if(document.body.dataset.gor!=="yol"){return}
  const gun=bugun(),bas=i=>B.find(b=>b.id===i)?.ad||"",ig=z=>{const d=new Date(z);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
  const gec=[...G.filter(g=>g.bitti).map(g=>({t:g.bitis?ig(g.bitis):g.tarih||gun,z:g.bitis||0,a:g.ad,y:[KIM[g.bitiren]&&g.bitiren?KIM[g.bitiren]+" bitirdi":"",bas(g.baslik)].filter(Boolean).join(", "),s:"bt k"+(g.bitiren||0)})),
    ...N.map(n=>({t:ig(n.zaman),z:n.zaman,a:n.m,y:(KIM[n.yazan]||"")+" kaldığı yeri yazdı, "+proAd(n.proje),s:"nt"}))].sort((x,y)=>x.t.localeCompare(y.t)||x.z-y.z);
  const ac=G.filter(g=>!g.bitti),gk=ac.filter(g=>g.tarih&&g.tarih<gun),is=g=>({t:g.tarih,a:g.ad,y:[g.kim?KIM[g.kim]:"",bas(g.baslik)].filter(Boolean).join(", "),s:"",k:g.id});
  const ile=[...ac.filter(g=>g.tarih&&g.tarih>=gun).map(is),...(projeAcik()?PR:[]).filter(p=>p.teslim&&p.asama<3&&p.teslim>=gun).map(p=>({t:p.teslim,a:p.ad+" teslim",y:kalanYazi(p.teslim),s:"ts",p:p.id}))].sort((x,y)=>x.t.localeCompare(y.t)||(x.s==="ts")-(y.s==="ts"));
  const yok=ac.filter(g=>!g.tarih).length;let on="";
  const sat=L=>L.map(x=>{const y=x.t!==on;on=x.t;return `<li class="${x.s}"><time>${y?(x.t===gun?"Bugün":tr(x.t)):""}</time><i></i><div>${x.k||x.p?`<button type="button" ${x.k?`data-is="${esc(x.k)}"`:`data-pro="${esc(x.p)}"`}>${esc(x.a)}</button>`:`<b>${esc(x.a)}</b>`}<small>${esc(x.y)}</small></div></li>`}).join("");
  const g2=yolEski?gec:gec.slice(-8);
  $("yol").innerHTML=`<section class="a1"><div class="w"><h2>Yolumuz</h2><p class="yo">${G.filter(g=>g.bitti).length} iş bitti, ${ac.length} iş kaldı</p><button type="button" class="kal" id="y-oz" data-oz="1">Haftanın özeti</button>${gec.length>g2.length?`<button type="button" class="kal" data-eski="1">Daha eskiler</button>`:""}<ol class="yl">${sat(g2)}<li class="bg" id="y-bugun"><time></time><i></i><div><b>Buradasınız</b><small>${gk.length?gk.length+" iş gecikti":"Geciken iş yok"}</small></div></li>${(on="",sat(gk.map(g=>({...is(g),s:"gk"}))))}${(on="",sat(ile))}</ol>${yok?`<p class="not">Tarihi olmayan ${yok} iş çizgide görünmez.</p>`:""}</div></section>`;
}
$("yol").addEventListener("click",e=>{const b=e.target.closest("button"),d=b?.dataset;if(!d)return;if(d.is)isAc(d.is);else if(d.oz)ozAc(0);else if(d.eski){yolEski=true;yolCiz()}else if(d.pro)projeTik(d,b)});
function gorSec(a){document.body.dataset.gor=a;$("gr-b").setAttribute("aria-pressed",a==="bugun");$("gr-y").setAttribute("aria-pressed",a==="yol");$("gr-r").setAttribute("aria-pressed",a==="raf");yolCiz();rafCiz();if(a==="yol")$("y-bugun")?.scrollIntoView({block:"center"})}
$("gr-b").onclick=()=>gorSec("bugun");$("gr-y").onclick=()=>gorSec("yol");$("gr-r").onclick=()=>gorSec("raf");
// Ertele: geciken ya da bugünkü işin tarihini kaydırır
function ertele(k,n){const g=gorev(k);if(!g)return;const e=g.tarih;kayit(()=>db.doc("gorevler/"+k).update({tarih:gunEkle(n)})).then(o=>o&&geri(n===1?"Yarına ertelendi":"Haftaya ertelendi",()=>db.doc("gorevler/"+k).update({tarih:e})))}

// Şimdi ne yapayım: tek iş önerir. Başkasına ait ya da başkası beklenen işler çıkmaz.
let neL=[],neI=0;
function neAc(){
  const m=ben(),gun=bugun(),yk=gunEkle(3),puan=g=>(g.bekle===m?100:0)+(g.tarih&&g.tarih<gun?60:g.tarih===gun?50:g.tarih&&g.tarih<=yk?20:0)+(g.kim===m?30:g.kim===3?15:0);
  neL=G.filter(g=>!g.bitti&&g.kim!==3-m&&(!g.bekle||g.bekle===m)).sort((a,b)=>puan(b)-puan(a)||(a.tarih||"9999").localeCompare(b.tarih||"9999")||(a.sira||0)-(b.sira||0)).map(g=>g.id);neI=0;neCiz();$("fn").showModal()}
function neCiz(){
  const g=gorev(neL[neI]),m=ben(),gun=bugun();if(!g){$("ne-i").innerHTML=`<h2>Şu an sana düşen iş yok</h2><p>Dinlen ya da yeni bir iş ekle.</p>`;$("ne-d").hidden=true;return}
  const n=g.bekle===m?KIM[3-m]+" seni bekliyor":g.tarih&&g.tarih<gun?"Bu iş gecikti":g.tarih===gun?"Bugünün işi":g.kim===m?"Senin işin":g.tarih?"Sırada, "+tr(g.tarih):"Sırada";
  $("ne-i").innerHTML=`<p class="ne-n">${esc(n)}</p><h2>${esc(g.ad)}</h2><p>${esc(B.find(b=>b.id===g.baslik)?.ad||"")}</p>${g.olcut?`<p class="ne-o">Bitince: ${esc(g.olcut)}</p>`:""}`;$("ne-d").hidden=false;$("ne-al").hidden=g.kim===m;$("ne-bas").hidden=neL.length<2}
$("ne-bas").onclick=()=>{neI=(neI+1)%neL.length;neCiz()};
$("ne-al").onclick=()=>{const k=neL[neI];kayit(()=>db.doc("gorevler/"+k).update({kim:ben()})).then(o=>{if(o){$("fn").close();geri("Bu iş artık sende",()=>db.doc("gorevler/"+k).update({kim:0}))}})};
$("ne-bit").onclick=()=>{const k=neL[neI];kayit(()=>db.doc("gorevler/"+k).update({bitti:true,bitiren:ben(),bitis:Date.now()})).then(o=>{if(o){neL.splice(neI,1);if(neI>=neL.length)neI=0;neCiz()}})};

// Haftanın özeti
let ozK=0;
function ozAc(k){ozK=k;ozCiz();if(!$("fo").open)$("fo").showModal()}
function ozCiz(){
  const p=pzt(ozK).split("-").map(Number),a=+new Date(p[0],p[1]-1,p[2]),b=+new Date(p[0],p[1]-1,p[2]+7),ic=z=>z>=a&&z<b,son=new Date(p[0],p[1]-1,p[2]+6);
  const bt=G.filter(g=>g.bitti&&ic(g.bitis)).sort((x,y)=>x.bitis-y.bitis),h=[1,2,3].map(i=>hedef(ozK,i)).filter(x=>x.m),kr=K.filter(k=>k.cevap==="olur"&&ic(k.cevapZaman)),gc=G.filter(g=>!g.bitti&&g.tarih&&g.tarih<bugun());
  const L=(x,f)=>`<ul>${x.map(f).join("")}</ul>`,kisi=i=>{const x=bt.filter(g=>(g.bitiren||0)===i);return x.length?`<h3><i class="nk k${i}"></i>${i?KIM[i]:"Diğer"}, ${x.length} iş</h3>`+L(x,g=>`<li>${esc(g.ad)}</li>`):""};
  $("oz-i").innerHTML=`<h2>${ozK===0?"Bu hafta":ozK===-1?"Geçen hafta":"Haftanın özeti"}</h2><p>${tr(pzt(ozK))} - ${son.getDate()} ${AY[son.getMonth()]}</p><p class="oz-s"><b>${bt.length}</b> iş bitti</p>${kisi(1)}${kisi(2)}${kisi(0)}${h.length?`<h3>Hedefler, ${h.filter(x=>x.ok).length}/${h.length}</h3>`+L(h,x=>`<li>${esc(x.m)}: <b>${x.ok?"tamam":"kaldı"}</b></li>`):""}${kr.length?`<h3>Verilen kararlar</h3>`+L(kr,k=>`<li>${esc(k.metin)}</li>`):""}${ozK===0&&gc.length?`<h3>Geciken ${gc.length} iş</h3>`+L(gc.slice(0,5),g=>`<li>${esc(g.ad)}</li>`):""}`;
  $("oz-s").disabled=ozK>=0}
$("oz-o").onclick=()=>{ozK--;ozCiz()};$("oz-s").onclick=()=>{ozK++;ozCiz()};
$("oz-h").onclick=()=>{$("fo").close();hafta=1;sekme("is");gorSec("bugun");ustCiz();$("ust").querySelector(".hf")?.scrollIntoView({block:"center"})};

// Link rafı
let LN=[],duzL=null;
const HAZIR=[["BAKİ uygulaması","https://aarda21.github.io/Baki_Takip/"],["Instagram","https://www.instagram.com/baki.tbc/"],["GitHub deposu","https://github.com/AArda21/Baki_Takip"],["Firebase","https://console.firebase.google.com/project/baki-takip"]];
const alanAdi=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch{return""}};
function rafCiz(){if(document.body.dataset.gor!=="raf")return;const od=document.activeElement?.id;
  $("raf").innerHTML=`<section class="a1"><div class="w"><h2>Link rafı</h2><p class="yo">İkinizin sık açtığı yerler. Parola yazmayın.</p>${[...LN].sort((a,b)=>(a.sira||0)-(b.sira||0)).map(l=>{const u=/^https:\/\//.test(l.url)?l.url:"";return `<div class="so"><a class="la" href="${esc(u)}" target="_blank" rel="noopener"><b>${esc(l.ad)}</b><small>${esc(alanAdi(u))}</small></a><button type="button" id="l-${esc(l.id)}" data-lduz="${esc(l.id)}">Düzenle</button></div>`}).join("")||`<div class="cev"><button type="button" class="ana" id="l-haz" data-lhaz="1">Hazır linkleri ekle</button></div>`}<button type="button" class="ekle" id="l-yeni" data-lyeni="1">+ Link ekle</button></div></section>`;
  if(od&&document.activeElement===document.body)$(od)?.focus({preventScroll:true})}
function linkAc(l){duzL=l||null;$("fl-b").textContent=l?"Linki düzenle":"Yeni link";$("l-ad").value=l?.ad||"";$("l-url").value=l?.url||"";$("l-ek").hidden=!l;$("l-h").hidden=true;$("fl").showModal()}
$("raf").addEventListener("click",e=>{const d=e.target.closest("button")?.dataset;if(!d)return;
  if(d.lduz)linkAc(LN.find(x=>x.id===d.lduz));else if(d.lyeni)linkAc();
  else if(d.lhaz)kayit(()=>Promise.all(HAZIR.map(([ad,url],i)=>db.doc("linkler/hazir-"+(i+1)).set({ad,url,sira:i+1}))))});
$("f-lin").onsubmit=e=>{e.preventDefault();const ad=$("l-ad").value.trim();let url=$("l-url").value.trim();if(!ad||!url)return;if(!/^[a-z][a-z0-9+.-]*:/i.test(url))url="https://"+url;
  if(!/^https:\/\/[^\s]+\.[^\s]+$/.test(url)){$("l-h").textContent="Link https:// ile başlamalı.";$("l-h").hidden=false;return}
  const l=duzL;kaydet(()=>l?db.doc("linkler/"+l.id).update({ad,url}):db.collection("linkler").doc().set({ad,url,sira:Date.now()}),"l-h")};
$("l-sil").onclick=async()=>{const l=duzL,v=govde(l);await kaydet(()=>db.doc("linkler/"+l.id).delete(),"l-h");if(!$("fl").open)geri("Link silindi",()=>db.doc("linkler/"+l.id).set(v))};

// Buluşunca konuşulacaklar
let BL=[],secBul=null;
function bulCiz(){const od=document.activeElement?.id,ac=BL.filter(x=>!x.ok).sort((a,b)=>a.zaman-b.zaman),bt=BL.filter(x=>x.ok).sort((a,b)=>(b.okz||0)-(a.okz||0));
  $("r-bul").textContent=ac.length;$("r-bul").hidden=!ac.length;
  const sat=x=>{const i=esc(x.id);return `<div class="bu${x.ok?" ok":""}"><input type="checkbox" id="bo-${i}" data-bok="${i}"${x.ok?" checked":""} aria-label="${esc(x.m)}, konuşuldu"><button type="button" class="bm" id="bm-${i}" data-bsec="${i}" aria-expanded="${secBul===x.id}"><b>${esc(x.m)}</b><small>${KIM[x.yazan]||""}, ${gunu(x.zaman)}</small></button>${secBul===x.id?`<div class="cev"><button type="button" class="ana" data-bkar="${i}">Karar yap</button><button type="button" data-bis="${i}">İşe çevir</button><button type="button" data-bsil="${i}">Sil</button></div>`:""}</div>`};
  $("bulus").innerHTML=(ac.length?`<h3>Konuşulacak ${ac.length} şey</h3>${ac.map(sat).join("")}`:`<p class="sus">Liste boş. Aklına geleni yaz, buluşunca açıp tek tek işaretleyin.</p>`)+(bt.length?`<details id="bul-e"${$("bul-e")?.open?" open":""}><summary>Konuşuldu (${bt.length})</summary>${bt.map(sat).join("")}<div class="cev"><button type="button" data-btem="1">Konuşulanları temizle</button></div></details>`:"");
  if(od&&document.activeElement===document.body)$(od)?.focus({preventScroll:true})}
$("f-bul").onsubmit=async e=>{e.preventDefault();const m=$("bu-m").value.trim();if(!m)return;$("bu-m").value="";if(!await kayit(()=>db.collection("bulusma").doc().set({m,yazan:ben(),zaman:Date.now(),ok:false}))){$("bu-m").value=m;$("bu-h").textContent=yazi;$("bu-h").hidden=false}else $("bu-h").hidden=true};
$("bulus").addEventListener("change",e=>{const i=e.target.dataset.bok;if(i)kayit(()=>db.doc("bulusma/"+i).update({ok:e.target.checked,okz:Date.now()})).then(o=>{if(!o)bulCiz()})});
$("bulus").addEventListener("click",e=>{const d=e.target.closest("button")?.dataset;if(!d)return;
  if(d.bsec){secBul=secBul===d.bsec?null:d.bsec;return bulCiz()}
  if(d.btem){const L=BL.filter(x=>x.ok).map(x=>[x.id,govde(x)]);return kayit(()=>Promise.all(L.map(([i])=>db.doc("bulusma/"+i).delete()))).then(o=>o&&geri(L.length+" madde silindi",()=>Promise.all(L.map(([i,v])=>db.doc("bulusma/"+i).set(v)))))}
  const x=BL.find(y=>y.id===(d.bkar||d.bis||d.bsil));if(!x)return;secBul=null;
  if(d.bkar)kayit(async()=>{await db.collection("konular").doc().set({metin:x.m,tur:"karar",yazan:x.yazan||0,zaman:Date.now(),cevap:"olur",cevaplayan:3,gerekce:"",cevapZaman:Date.now()});await db.doc("bulusma/"+x.id).update({ok:true,okz:Date.now()})}).then(o=>o&&geri("Kararlar'a eklendi",()=>db.doc("bulusma/"+x.id).update({ok:false})));
  else if(d.bis){if(B.length)isAc(null,B[0].id,{ad:String(x.m).slice(0,80),baslik:B[0].id,bul:x.id})}
  else{const v=govde(x);kayit(()=>db.doc("bulusma/"+x.id).delete()).then(o=>o&&geri("Silindi",()=>db.doc("bulusma/"+x.id).set(v)))}});

// Arama
const duz=t=>String(t||"").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
let AR=[];
function araCiz(){const q=duz($("ar-m").value.trim());if(q.length<2){$("ar-s").innerHTML=`<p class="sus">En az iki harf yaz.</p>`;return}
  const v=(...x)=>x.some(t=>duz(t).includes(q));AR=[];const e=(tur,ad,alt,git)=>AR.push({tur,ad,alt,git});
  G.filter(g=>v(g.ad,g.olcut)).forEach(g=>e("İş",g.ad,(B.find(b=>b.id===g.baslik)?.ad||"")+(g.bitti?", bitti":g.tarih?", "+tr(g.tarih):""),()=>isAc(g.id)));
  if(projeAcik())PR.forEach(p=>{const pr=()=>{ACP=p.id;projeCiz();sekme("pro")};if(v(p.ad,p.not))e("Proje",p.ad,kalanYazi(p.teslim),pr);sorular(p).filter(([,s])=>v(s.s,s.c)).forEach(([,s])=>e("Soru",s.s,s.c||"cevap yok",pr))});
  K.filter(k=>v(k.metin,k.gerekce)).forEach(k=>e(TUR[k.tur]||"Fikir",k.metin,CEV[k.cevap]||"cevap bekliyor",()=>{sekme("kon");altSec("kar")}));
  BL.filter(x=>v(x.m)).forEach(x=>e("Buluşma",x.m,x.ok?"konuşuldu":"konuşulacak",()=>{sekme("kon");altSec("bul")}));
  N.filter(n=>v(n.m)).forEach(n=>e("Nerede kaldık",n.m,proAd(n.proje)+", "+nezaman(n.zaman),()=>{sekme("is");gorSec("yol")}));
  LN.filter(l=>v(l.ad,l.url)).forEach(l=>e("Link",l.ad,alanAdi(l.url),()=>{sekme("is");gorSec("raf")}));
  M.filter(x=>v(x.metin)).reverse().forEach(x=>e("Sohbet",x.metin,(KIM[x.yazan]||"")+", "+nezaman(x.zaman),()=>{sekme("kon");altSec("soh");$("ms-"+x.id)?.scrollIntoView({block:"center"})}));
  $("ar-s").innerHTML=AR.length?`<p class="ar-n">${AR.length} sonuç</p>`+AR.slice(0,60).map((x,i)=>`<button type="button" data-ar="${i}"><small>${esc(x.tur)}</small><b>${esc(x.ad)}</b><span>${esc(x.alt)}</span></button>`).join(""):`<p class="sus">Bulunamadı. Sohbette sadece son 100 mesajda arar.</p>`}
$("ar-ac").onclick=()=>{$("ar-m").value="";araCiz();$("fa").showModal();$("ar-m").focus()};$("ar-m").oninput=araCiz;$("f-ara").onsubmit=e=>e.preventDefault();
$("ar-s").onclick=e=>{const i=e.target.closest("button")?.dataset.ar;if(i!==undefined){$("fa").close();AR[i].git()}};

// Sohbet: WhatsApp gibi yazışma. Son 100 mesaj gösterilir.
let M=[],okundu=0,yazdim=0,secMes=null;
const saat=z=>{const d=new Date(z);return String(d.getHours()).padStart(2,"0")+"."+String(d.getMinutes()).padStart(2,"0")};
const sohbette=()=>document.body.dataset.sekme==="kon"&&document.body.dataset.alt==="soh"&&!document.hidden&&!!db;
function rozet(){const m=ben(),y=M.filter(x=>x.yazan!==m&&x.zaman>okundu).length,b=K.filter(k=>!k.cevap&&k.yazan!==m).length;
  $("rozet").textContent=y+b;$("rozet").hidden=!(y+b);$("r-soh").textContent=y;$("r-soh").hidden=!y;$("r-kar").textContent=b;$("r-kar").hidden=!b}
function sohbetBak(){if(sohbette()){const s=M.at(-1)?.zaman||0;if(s>okundu){okundu=s;if(ayar&&s>yazdim){yazdim=s;ayar.birlestir({sohbet:s}).catch(()=>{})}}}rozet()}
function sohbetCiz(){
  const m=ben(),dip=innerHeight+scrollY>=document.documentElement.scrollHeight-160;let g="";
  $("mesajlar").innerHTML=M.map(x=>{const d=gunu(x.zaman),b=d!==g?(g=d,`<p class="tar">${d===gunu(Date.now())?"Bugün":d}</p>`):"",i=esc(x.id);
    return b+`<div class="ms ${x.yazan===m?"be":"ot"} k${x.yazan===2?2:x.yazan===1?1:0}"><button type="button" id="ms-${i}" data-ms="${i}" aria-expanded="${secMes===x.id}"><span>${esc(x.metin)}</span><small>${saat(x.zaman)}</small></button>${secMes===x.id?`<div class="cev"><button type="button" data-fikir="${i}">Fikir yap</button>${x.yazan===m?`<button type="button" data-mesil="${i}">Sil</button>`:""}</div>`:""}</div>`}).join("")||`<p class="sus">Henüz mesaj yok. İlk mesajı sen yaz.</p>`;
  if(sohbette()&&dip)scrollTo(0,document.documentElement.scrollHeight);sohbetBak();
}
function altSec(a){document.body.dataset.alt=a;$("a-kar").setAttribute("aria-pressed",a==="kar");$("a-soh").setAttribute("aria-pressed",a==="soh");$("a-bul").setAttribute("aria-pressed",a==="bul");bulCiz();if(a==="soh"){sohbetCiz();scrollTo(0,document.documentElement.scrollHeight)}else scrollTo(0,0);sohbetBak()}
$("a-kar").onclick=()=>altSec("kar");$("a-soh").onclick=()=>altSec("soh");$("a-bul").onclick=()=>altSec("bul");altSec("kar");
$("f-soh").onsubmit=async e=>{e.preventDefault();const metin=$("s-metin").value.trim();if(!metin||!db)return;$("s-metin").value="";$("s-h").hidden=true;
  scrollTo(0,document.documentElement.scrollHeight);
  if(!await kayit(()=>db.collection("mesajlar").doc().set({metin,yazan:ben(),zaman:Date.now()}))){$("s-metin").value=metin;$("s-h").textContent=yazi;$("s-h").hidden=false}};
$("mesajlar").addEventListener("click",e=>{const d=e.target.closest("button")?.dataset;if(!d)return;
  if(d.ms){secMes=secMes===d.ms?null:d.ms;return sohbetCiz()}
  const x=M.find(y=>y.id===(d.fikir||d.mesil));if(!x)return;secMes=null;
  if(d.fikir)kayit(()=>db.collection("konular").doc().set({metin:String(x.metin).slice(0,500),tur:"fikir",yazan:x.yazan,zaman:Date.now(),cevap:""})).then(o=>{sohbetCiz();if(o)altSec("kar")});
  else{const v=govde(x);kayit(()=>db.doc("mesajlar/"+x.id).delete()).then(o=>o&&geri("Mesaj silindi",()=>db.doc("mesajlar/"+x.id).set(v)))}});

// Sen yokken: son girişten beri diğerinin yaptıkları
let once=0,gelen={};
function ozet(){
  const m=ben(),o=3-m,e=$("yok");if(!once||!m||!gelen.gorevler||!gelen.konular){e.hidden=true;return}
  const b=G.filter(g=>g.bitti&&g.bitiren===o&&g.bitis>once).length,y=G.filter(g=>g.yazan===o&&g.sira>once).length,k=K.filter(x=>x.yazan===o&&x.zaman>once).length,c=K.filter(x=>x.yazan===m&&x.cevaplayan===o&&x.cevapZaman>once).length;
  const me=M.filter(x=>x.yazan===o&&x.zaman>once).length;
  const L=[me&&me+" mesaj attı",b&&b+" iş bitirdi",y&&y+" iş ekledi",k&&k+" şey yazdı",c&&c+" cevap verdi"].filter(Boolean);
  e.hidden=!L.length;e.textContent="Sen yokken "+KIM[o]+" "+L.join(", ")+".";
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&db){uzaktan();sohbetBak()}if(document.hidden&&ayar&&ben())ayar.birlestir({son:Date.now()}).catch(()=>{})});
const kapi=m=>{$("kapi").hidden=false;$("g-h").textContent=m||""};
const HATA={"auth/wrong-password":"Parola yanlış.","auth/invalid-login-credentials":"Parola yanlış.","auth/missing-password":"Parolanı yaz.","auth/operation-not-allowed":"Firebase'de Email/Password girişi kapalı.","auth/invalid-credential":"Parola yanlış.","auth/too-many-requests":"Çok fazla deneme oldu. Biraz bekleyip tekrar dene.","auth/network-request-failed":"İnternet bağlantısı yok gibi görünüyor.","auth/user-disabled":"Bu hesap kapatılmış.","auth/user-not-found":"Bu kişi Firebase'de eklenmemiş."};
const hata=e=>HATA[e?.code]||"Giriş olmadı. Hata: "+(e?.code||e?.message||"bilinmiyor");
const YOL=/^(basliklar|gorevler|konular|projeler|haftalar|kaldik|linkler|bulusma)\/[A-Za-z0-9_-]{1,60}$/;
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

gorSec("bugun");ciz();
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
    if(!u){db=null;ayar=null;B=[];G=[];K=[];M=[];PR=[];N=[];HF=[];LN=[];BL=[];hafta=0;ACP=null;okundu=0;yazdim=0;TEL={};once=0;sohbetCiz();altSec("kar");gelen={};konuCiz();ozet();sekme("is");hazir=false;yazi="";ciz();$("f-gir").hidden=false;kapi();return}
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
    dinle("projeler",x=>PR=x);dinle("haftalar",x=>HF=x);dinle("linkler",x=>{LN=x;rafCiz()});dinle("bulusma",x=>{BL=x;bulCiz()});
    kes.push(db.son("kaldik",100,s=>{N=s.docs.map(d=>({...d.data(),id:d.id}));ciz()},()=>{}));
    kes.push(db.son("mesajlar",100,s=>{M=s.docs.map(d=>({...d.data(),id:d.id})).reverse();sohbetCiz();ozet()},()=>{}));
    ayar=db.doc("kisiler/"+u.uid);
    try{const s=await ayar.get(),x=s.exists?s.data():{};once=x.son||0;okundu=Math.max(okundu,x.sohbet||0);yazdim=okundu;sohbetBak();konuCiz();ozet();ayar.birlestir({son:Date.now()}).catch(()=>{})}catch{}
    uzaktan();
  });
}
