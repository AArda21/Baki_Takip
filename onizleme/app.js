import{baslat}from"../veri.js";
import ayarlar from"../ayar.js";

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
// "yok": başlığı seçilmemiş ya da başlığı silinmiş işler. Listede en üstte "Başlıksız" altında durur.
const bosta=g=>!B.some(b=>b.id===g.baslik),BB=()=>G.some(bosta)?[{id:"yok",ad:"Başlıksız"},...B]:B;
const isler=b=>G.filter(b==="yok"?bosta:g=>g.baslik===b).sort((x,y)=>(x.tarih||"9999").localeCompare(y.tarih||"9999")||(x.sira||0)-(y.sira||0));
const NS="http://www.w3.org/2000/svg",H=1092;

// Kapalı duran başlıklar: hangileri açık, sadece bu telefonda hatırlanır
let ACIK=new Set();try{ACIK=new Set(JSON.parse(localStorage.getItem("baki-acik"))||[])}catch{}ACIK.add("yok");
const gunEkle=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const BEK=["","Akif bekleniyor","Batu bekleniyor","Dükkân bekleniyor"];
// Bir işin satırı: kutu işaretler, yazıya dokununca ayrıntı açılır. p: aynı iş iki yerde görünebildiği için kimlik öneki
const gunYaz=g=>{const gun=bugun();return !g.tarih?"":g.tarih===gun?"bugün":g.tarih===gunEkle(1)?"yarın":tr(g.tarih)+(!g.bitti&&g.tarih<gun?", gecikti":"")};
const kimYaz=g=>`${g.kim===1||g.kim===2?`<i class="nk k${g.kim}"></i>`:g.kim===3?`<i class="nk k1"></i><i class="nk k2 ust"></i>`:""}${g.kim?KIM[g.kim]:""}`;
const adimL=g=>Array.isArray(g.adimlar)?g.adimlar.filter(a=>a&&a.m):[],adimY=g=>{const L=adimL(g);return L.length?L.filter(a=>a.ok).length+"/"+L.length+" adım":""};
function satir(g,p=""){const k=esc(g.id),gc=!g.bitti&&g.tarih&&g.tarih<bugun(),bk=!g.bitti&&BEK[g.bekle],gy=gunYaz(g),ky=kimYaz(g);
  if(SEC){const v=SEC.has(g.id);return `<button type="button" class="is sc${v?" se":""}" id="${p}s-${k}" data-sec="${k}" aria-pressed="${v}"><i></i><span><b>${esc(g.ad)}</b><small>${[ky,gy,g.bitti?"bitti":""].filter(Boolean).join(", ")||"Kim ve tarih yok"}</small></span></button>`}
  return `<div class="is${g.bitti?" ok":""}" data-kay="${k}"><input type="checkbox" id="${p}c-${k}" data-bit="${k}"${g.bitti?" checked":""} aria-label="${esc(g.ad)}, bitti"><button type="button" id="${p}g-${k}" data-is="${k}"><b>${esc(g.ad)}</b><small${gc?' class="gc"':""}>${[ky,gy,bk?esc(bk):"",adimY(g),g.oneri?"öneri":""].filter(Boolean).join(", ")||"Ayrıntı ekle"}</small></button></div>`}
const basIci=(b,L)=>L.map(g=>satir(g)).join("")+(SEC?"":`<button type="button" class="kal" id="e-${esc(b.id)}" data-ekle="${esc(b.id)}">+ İş ekle</button>${b.not?`<p class="not" style="margin-top:16px">${esc(b.not)}</p>`:""}${b.id==="yok"?"":`<button type="button" class="kal" id="d-${esc(b.id)}" data-bas="${esc(b.id)}">Başlığı düzenle</button>`}`);

// Seçme: SEC doluyken satırlar işaretlenir, alttaki çubuktan topluca bitirilir ya da silinir
let SEC=null,YD=[];
const secAlan=()=>{const p=document.body.dataset.sekme==="pro"&&PR.find(x=>x.id===ACP);return p?isler(p.baslik):BB().flatMap(b=>isler(b.id))};
function secAc(k){if(document.body.dataset.sekme!=="pro"||!ACP){sekme("is");gorSec("bugun")}SEC=new Set(k?[k]:[]);ciz();if(k)navigator.vibrate?.(15)}
function secKap(){SEC=null;ciz()}
function secCiz(){document.body.classList.toggle("secim",!!SEC);$("secb").hidden=!SEC;if(!SEC)return;for(const k of[...SEC])if(!gorev(k))SEC.delete(k);const n=SEC.size,L=secAlan();$("sc-n").textContent=n?n+" seçili":"İşlere dokun";$("sc-t").textContent=L.length&&L.every(g=>SEC.has(g.id))?"Bırak":"Tümü";$("sc-b").disabled=$("sc-s").disabled=!n}
async function topluSil(ids){if(!ids.length)return false;let y;const o=await kayit(async()=>{y=await db.topluSil(ids)});if(!o){geri(yazi);return false}geri(ids.length===1?"İş silindi":ids.length+" iş silindi",()=>db.geriAl(y));return true}
async function tekSil(k){const g=gorev(k);if(!g)return;const v=govde(g);if(await kayit(()=>db.doc("gorevler/"+k).delete()))geri("İş silindi",()=>db.doc("gorevler/"+k).set(v));else ciz()}
function tumSil(){const n=G.length,y=[...YD].sort((a,b)=>b.zaman-a.zaman).find(x=>Object.keys(x.isler||{}).length);$("ts-m").textContent=n?n+" iş silinecek. Projeler, başlıklar, kararlar ve sohbet kalır.":"Listede hiç iş yok.";$("ts-s").hidden=!n;$("ts-s").textContent=n+" işi sil";$("ts-g").hidden=!y;if(y){$("ts-g").dataset.y=y.id;$("ts-g").textContent="Son silinen "+Object.keys(y.isler).length+" işi geri getir"}$("ts-h").textContent="";$("fts").showModal()}

function ciz(){
  B.sort((x,y)=>(x.sira||0)-(y.sira||0));
  const T=BB().flatMap(b=>isler(b.id)),N=T.length,n=T.filter(x=>x.bitti).length,gun=bugun(),tam=N>0&&n===N;
  $("n").textContent=$("mini").textContent=n+"/"+N;
  const h=H/Math.max(N,1),bos=tam?0:Math.min(5,h*.15);
  while($("kes").children.length>n)$("kes").lastChild.remove();
  while($("kes").children.length<n){const r=document.createElementNS(NS,"rect");r.setAttribute("x",0);r.setAttribute("width",1230);$("kes").append(r)}
  [...$("kes").children].forEach((r,i)=>{r.setAttribute("y",H-(i+1)*h+bos);r.setAttribute("height",h-bos+(tam?1:0))});
  $("uc").setAttribute("transform",`translate(0 ${Math.max(H-n*h-6,48)})`);$("uc").style.display=tam?"none":"";
  const s=T.filter(x=>!x.bitti).sort((x,y)=>(x.tarih||"9999").localeCompare(y.tarih||"9999"))[0];
  $("sira").textContent=!hazir?"Yükleniyor":s?"Sıradaki: "+s.ad+(s.tarih?", "+tr(s.tarih):""):N?"Hepsi bitti, logo tamam":"İlk işi ekleyin";
  const od=document.activeElement?.id;
  const P=projeAcik()?PR:[],bagli=new Set(P.map(p=>p.baslik)),B2=BB().filter(b=>!bagli.has(b.id)),m=ben(),yarin=gunEkle(1);
  const yakin=T.filter(x=>!x.bitti&&((x.tarih&&x.tarih<=yarin)||(m&&x.bekle===m))).sort((x,y)=>(y.bekle===m)-(x.bekle===m)||(x.tarih||"9999").localeCompare(y.tarih||"9999")).slice(0,5);
  const ne=neBul(),yk=yakin.filter(g=>g.id!==ne?.id),hs=[1,2,3].map(i=>hedef(0,i)).filter(x=>x.m),n0=sonNot();
  $("liste").innerHTML=SEC&&hazir?BB().map(b=>[b,isler(b.id)]).filter(x=>x[1].length).map(([b,L])=>`<section class="a1 sk"><div class="w"><h2>${esc(b.ad)}</h2>${L.map(g=>satir(g)).join("")}</div></section>`).join("")||`<section class="a1"><div class="w"><h2>Seçecek iş yok</h2></div></section>`:!hazir?`<section class="a1"><div class="w"><h2>Liste yükleniyor</h2></div></section>`:bilSerit()+durumSerit()+(ne?neKart(ne):"")+
    (yk.length?`<section class="a1 yk"><div class="w"><h2>Bugün ve yakında</h2>${yk.map(g=>satir(g,"y")).join("")}</div></section>`:"")+
    `<section class="a1 alt0"><div class="w"><button type="button" class="kp" id="s-haf" data-git="hafta"><span>Bu hafta</span><small>${hs.length?hs.filter(x=>x.ok).length+"/"+hs.length+" hedef":"hedef seçin"}</small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    <button type="button" class="kp" id="s-kal" data-git="hafta"><span>Nerede kaldık</span><small class="kis">${n0?esc(n0.m):"not yok"}</small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    <button type="button" class="kp" id="s-tum" data-tum="1" aria-expanded="${TUM}"><span>Bütün işler</span><small>${n}/${N} bitti</small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${TUM?"M5 15l7-7 7 7":"M5 9l7 7 7-7"}"/></svg></button></div></section>`+
    (TUM?B2.map(b=>{const L=isler(b.id),ac=ACIK.has(b.id),k=esc(b.id),kl=L.filter(x=>!x.bitti).length;
    return `<section class="kap a1 ic"><div class="w"><button type="button" class="kp" id="o-${k}" data-ac="${k}" aria-expanded="${ac}"><span>${esc(b.ad)}</span><small>${L.length?kl||"bitti":"boş"}</small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ac?"M5 15l7-7 7 7":"M5 9l7 7 7-7"}"/></svg></button>${ac?`<div class="acik">${basIci(b,L)}</div>`:""}</div></section>`}).join("")+`<section class="a1 ic"><div class="w"><button type="button" class="kal" id="yeni2" data-yenibas="1">+ İş başlığı ekle</button></div></section>`:"");
  fotoDoldur($("liste"));
  projeCiz();ustCiz();yolCiz();secCiz();
  if(od&&document.activeElement===document.body)$(od)?.focus({preventScroll:true});
  $("kayit").textContent=yazi||"Dokun, işaretle. Bir işi düzenlemek için adına dokun.";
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
  if(d.sec){SEC?.has(d.sec)?SEC.delete(d.sec):SEC?.add(d.sec);ciz()}
  else if(d.kim){const g=gorev(d.kim);if(g)kayit(()=>db.doc("gorevler/"+d.kim).update({kim:((g.kim||0)+1)%4}))}
  else if(d.ac){ACIK.has(d.ac)?ACIK.delete(d.ac):ACIK.add(d.ac);try{localStorage.setItem("baki-acik",JSON.stringify([...ACIK]))}catch{}ciz()}
  else if(d.git)gorSec(d.git);
  else if(d.tum){TUM=!TUM;ciz()}
  else if(d.yenibas)basAc(null);
  else if(d.nebas)neBaska();
  else if(d.neal)kayit(()=>db.doc("gorevler/"+d.neal).update({kim:ben()}));
  else if(d.nebit){const k=d.nebit;kayit(()=>db.doc("gorevler/"+k).update({bitti:true,bitiren:ben(),bitis:Date.now()})).then(o=>o&&geri("Bitti, eline sağlık",()=>db.doc("gorevler/"+k).update({bitti:false,bitiren:0,bitis:0})))}
  else if(d.durum)durumAc(d.durum);
  else if(d.bil==="ac")bilAc();
  else if(d.bil){try{localStorage.setItem("baki-bilsonra",Date.now())}catch{}ciz()}
  else if(d.is)isAc(d.is);else if(d.ekle)isAc(null,d.ekle);else if(d.bas)basAc(d.bas);else projeTik(d,b)});
}

// Sola kaydırınca sil, basılı tutunca seç
let kay=null,kayOn=0;
for(const yer of["liste","proje"]){const y=$(yer);
  y.addEventListener("touchstart",e=>{const s=e.target.closest("[data-kay]");clearTimeout(kay?.z);kay=null;if(!s||SEC||e.touches.length>1)return;const t=e.touches[0],k=s.dataset.kay;kay={s,k,x:t.clientX,y:t.clientY,d:0,yon:0,z:setTimeout(()=>{if(kay&&!kay.yon){kay=null;kayOn=Date.now();secAc(k)}},550)}},{passive:true});
  y.addEventListener("touchmove",e=>{if(!kay)return;const t=e.touches[0],dx=t.clientX-kay.x,dy=t.clientY-kay.y;
    if(!kay.yon){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;clearTimeout(kay.z);if(Math.abs(dy)>=Math.abs(dx)||dx>0){kay=null;return}kay.yon=1;kay.s.classList.add("ky")}
    if(e.cancelable)e.preventDefault();kay.d=Math.min(0,dx+10);kay.s.style.transform=`translateX(${kay.d}px)`;kay.s.classList.toggle("sn",-kay.d>kay.s.offsetWidth*.35)},{passive:false});
  const bit=iptal=>{if(!kay)return;clearTimeout(kay.z);const{s,k,d,yon}=kay;kay=null;if(!yon)return;kayOn=Date.now();s.classList.remove("ky");if(!iptal&&-d>s.offsetWidth*.35){s.style.transform="translateX(-110%)";setTimeout(()=>tekSil(k),160)}else{s.style.transform="";s.classList.remove("sn")}};
  y.addEventListener("touchend",()=>bit(false));y.addEventListener("touchcancel",()=>bit(true));
  y.addEventListener("click",e=>{if(Date.now()-kayOn<400){e.preventDefault();e.stopPropagation()}},true);
  y.addEventListener("contextmenu",e=>{if(e.target.closest("[data-kay],[data-sec]"))e.preventDefault()})}
$("sc-v").onclick=secKap;$("sc-t").onclick=()=>{const L=secAlan(),h=L.every(g=>SEC.has(g.id));SEC=new Set(h?[]:L.map(g=>g.id));ciz()};
$("sc-s").onclick=async()=>{const L=[...SEC||[]];if(await topluSil(L))secKap()};
$("sc-b").onclick=async()=>{const L=[...SEC||[]].filter(k=>gorev(k)&&!gorev(k).bitti),yap=v=>Promise.all(L.map(k=>db.doc("gorevler/"+k).update(v)));secKap();if(L.length&&await kayit(()=>yap({bitti:true,bitiren:ben(),bitis:Date.now()})))geri(L.length+" iş bitti",()=>yap({bitti:false,bitiren:0,bitis:0}))};
$("ts-s").onclick=async()=>{$("ts-h").textContent="Siliniyor";if(await topluSil(G.map(g=>g.id))){SEC=null;$("fts").close();ciz()}else $("ts-h").textContent=yazi};
$("ts-g").onclick=async e=>{const y=e.currentTarget.dataset.y;$("ts-h").textContent="Geri geliyor";if(await kayit(()=>db.geriAl(y))){$("fts").close();geri("İşler geri geldi")}else $("ts-h").textContent=yazi};

let acik=null;
const emin=(b,ilk)=>{b.classList.remove("emin");b.textContent=ilk};
function isAc(k,b,v){
  const g=v||(k?gorev(k):{baslik:b});if(!g)return;acik={tip:"is",k:k||null,b,konu:v?.konu,bul:v?.bul};
  $("fi-b").textContent=k?"İşi düzenle":"Yeni iş";$("i-baslik").innerHTML=`<option value="">Başlık yok</option>`+B.map(x=>`<option value="${esc(x.id)}">${esc(x.ad)}</option>`).join("");
  $("i-ad").value=g.ad||"";$("i-olcut").value=g.olcut||"";$("i-tarih").value=g.tarih||"";$("i-baslik").value=B.some(x=>x.id===g.baslik)?g.baslik:"";$("i-kim").value=g.kim||0;$("i-bekle").value=g.bekle||0;
  $("i-er").hidden=!k||!!g.bitti;$("i-s").hidden=!k;$("i-s").style.display=k?"":"none";$("i-h").hidden=true;emin($("i-sil"),"İşi sil");ADM=adimL(g).map(a=>({m:a.m,ok:!!a.ok}));$("i-adm").value="";adimCiz();if(!$("fi").open)$("fi").showModal();
}
// Bir işin adımları: var olan işte dokununca hemen kaydedilir, yeni işte Kaydet ile yazılır
let ADM=[];
function adimCiz(){$("i-al").innerHTML=ADM.map((a,i)=>`<div class="ad1"><label><input type="checkbox" data-ai="${i}"${a.ok?" checked":""}><span>${esc(a.m)}</span></label><button type="button" data-as="${i}" aria-label="Adımı sil: ${esc(a.m)}">Sil</button></div>`).join("")}
function adimYaz(){adimCiz();const k=acik?.k;if(k)kayit(()=>db.doc("gorevler/"+k).update({adimlar:ADM}))}
function adimEkle(){const m=$("i-adm").value.trim();if(!m||ADM.length>=25)return false;ADM.push({m,ok:false});$("i-adm").value="";return true}
$("i-al").addEventListener("change",e=>{const i=e.target.dataset.ai;if(i){ADM[i].ok=e.target.checked;adimYaz();$("i-al").querySelector(`[data-ai="${i}"]`)?.focus()}});
$("i-al").addEventListener("click",e=>{const i=e.target.closest("button")?.dataset.as;if(i){ADM.splice(+i,1);adimYaz()}});
$("i-ae").onclick=()=>{if(adimEkle())adimYaz();$("i-adm").focus()};
$("i-adm").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();if(adimEkle())adimYaz()}};
const isDeg=()=>({ad:$("i-ad").value.trim(),olcut:$("i-olcut").value.trim(),tarih:$("i-tarih").value,baslik:$("i-baslik").value,kim:+$("i-kim").value,bekle:+$("i-bekle").value});
const basDeg=()=>({ad:$("b-ad").value.trim(),not:$("b-not").value.trim(),simge:$("b-simge").value});
function basAc(k,v){
  const b=v||(k?B.find(x=>x.id===k):{simge:"kup"});if(!b)return;acik={tip:"bas",k:k||null};
  $("fb-b").textContent=k?"Başlığı düzenle":"Yeni iş başlığı";$("b-ad").value=b.ad||"";$("b-not").value=b.not||"";$("b-simge").value=SIM[b.simge]?b.simge:"kup";
  $("b-s").style.display=k?"":"none";$("b-yukari").disabled=B[0]?.id===k;$("b-h").hidden=true;emin($("b-sil"),"Başlığı sil");if(!$("fb").open)$("fb").showModal();
}
const kapat=()=>{for(const i of["fi","fb","fy","ft","fp","fs","fk","fh","fa","fo","fl","fm","fe","fd","fz","fg","ff","fbil","fts"])if($(i).open)$(i).close()};
for(const i of["fi","fb"])$(i).addEventListener("close",()=>acik=null);
document.querySelectorAll("[data-kapat]").forEach(b=>b.onclick=kapat);
const ben=()=>({akif:1,batu:2})[document.documentElement.dataset.kisi]||0;
let mesgul=false;
async function kaydet(f,h){if(mesgul)return;mesgul=true;const o=await kayit(f);mesgul=false;if(o)kapat();else{$(h).textContent=yazi;$(h).hidden=false}}
$("f-is").onsubmit=e=>{e.preventDefault();const v=isDeg(),k=acik?.k,konu=acik?.konu,bul=acik?.bul;if(!v.ad)return;
  adimEkle();v.adimlar=ADM;if(k)v.oneri=false;
  const o=3-ben(),es=k?G.find(x=>x.id===k):null,hb=v.bekle===o&&es?.bekle!==o?"Seni bekliyor: "+v.ad:v.kim===o&&es?.kim!==o?"Sana iş: "+v.ad:"";
  const yz=f=>async()=>{await f();if(hb)haber(hb,"is")};
  if(!k){TUM=true;ACIK.add(v.baslik||"yok")}
  kaydet(yz(()=>k?db.doc("gorevler/"+k).update(v):db.collection("gorevler").doc().set({...v,bitti:false,yazan:ben(),sira:Date.now()})),"i-h").then(()=>{if(konu&&!$("fi").open)kayit(()=>db.doc("konular/"+konu).update({iste:true}));if(bul&&!$("fi").open)kayit(()=>db.doc("bulusma/"+bul).update({ok:true,okz:Date.now()}))})};
$("f-bas").onsubmit=e=>{e.preventDefault();const v=basDeg(),k=acik?.k;if(!v.ad)return;
  kaydet(()=>k?db.doc("basliklar/"+k).update(v):db.collection("basliklar").doc().set({...v,sira:Date.now()}),"b-h")};
$("i-e1").onclick=()=>{const k=acik?.k;kapat();if(k)ertele(k,1)};$("i-e7").onclick=()=>{const k=acik?.k;kapat();if(k)ertele(k,7)};
$("b-yukari").onclick=()=>{const i=B.findIndex(b=>b.id===acik?.k);if(i<1)return;const a=B[i],u=B[i-1],x=a.sira||0,y=u.sira||0;
  kaydet(async()=>{await db.doc("basliklar/"+a.id).update({sira:y===x?y-1:y});await db.doc("basliklar/"+u.id).update({sira:x})},"b-h")};
let sure=0,don=null;
function geri(m,f){$("g-y").textContent=m;don=f||null;$("g-b").hidden=!f;$("geri").hidden=false;clearTimeout(sure);sure=setTimeout(()=>$("geri").hidden=true,9000)}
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
// Telefondaki simge kişiye göre: Akif gece mavisi + bordo, Batu yeşil
function simgeSec(k){const a=k==="akif"?"-akif":"";for(const[q,d]of[['link[rel=manifest]',"manifest"+a+".webmanifest"],['link[rel=apple-touch-icon]',"simge"+(a&&"-akif2")+"-180.png"],['link[rel=icon]',"simge"+(a&&"-akif2")+"-192.png"]]){const l=document.querySelector(q),y=l?.getAttribute("href").replace(/[^/]*$/,d);if(l&&l.getAttribute("href")!==y)l.setAttribute("href",y)}}
function kisi(k){if(!AD[k])return;simgeSec(k);kok.dataset.kisi=k;$("ben").setAttribute("aria-label",AD[k]+", ayarlar");try{localStorage.setItem("baki-kisi",k)}catch{}}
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
    const wa="https://wa.me/"+tel+"?text="+encodeURIComponent("BAKİ, "+(TUR[k.tur]||"Fikir").toLowerCase()+": "+k.metin+"\n"+location.origin+location.pathname.replace("onizleme/",""));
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
  const o=await kayit(()=>db.collection("konular").doc().set({metin,tur:new FormData(e.target).get("tur"),yazan:ben(),zaman:Date.now(),cevap:""}));mesgul=false;if(o)haber((TUR[new FormData(e.target).get("tur")]||"Fikir")+": "+metin,"kar");
  $("k-h").hidden=o;$("k-h").textContent=o?"":yazi;if(o){$("k-metin").value="";$("fd").close()}};
$("konular").addEventListener("click",e=>{const d=e.target.closest("button")?.dataset;if(!d)return;
  if(d.tel)return telAc("Önce "+(KIM[3-ben()]||"diğerinin")+" için numara yaz.");
  const k=K.find(x=>x.id===(d.ko||d.ise||d.xko));if(!k)return;
  if(d.cev){const g=$("n-"+k.id)?.value.trim()||"";if($("n-"+k.id))$("n-"+k.id).value="";kayit(()=>db.doc("konular/"+k.id).update({cevap:d.cev,cevaplayan:ben(),gerekce:g||k.gerekce||"",cevapZaman:Date.now()})).then(o=>o&&haber((CEV[d.cev]||"Cevap")+": "+k.metin,"kar"))}
  else if(d.ise){isAc(null,"yok",{ad:String(k.metin).slice(0,80),baslik:"",konu:k.id})}
  else{const v=govde(k);kayit(()=>db.doc("konular/"+k.id).delete()).then(o=>o&&geri("Silindi",()=>db.doc("konular/"+k.id).set(v)))}});
function sekme(a){if(a==="pro"&&!projeAcik())a="is";document.body.dataset.sekme=a;for(const x of["is","pro","kon"])x===a?$("s-"+x).setAttribute("aria-current","page"):$("s-"+x).removeAttribute("aria-current");scrollTo(0,0);sohbetBak()}
$("s-is").onclick=()=>{sekme("is");gorSec("bugun")};$("s-kon").onclick=()=>sekme("kon");$("s-pro").onclick=()=>{ACP=null;projeCiz();sekme("pro")};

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
const sonNot=()=>N[0];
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
  $("ust").innerHTML=!hazir?"":`<section class="a1 us"><div class="w"><h2>Nerede kaldık?</h2>${n?`<p class="kp0">${esc(proAd(n.proje))}</p>${kaldikYaz(n)}`:`<p class="sus" style="margin:8px 0 0">İşi bırakırken tek cümle yaz, diğeriniz oradan devam etsin.</p>`}<div class="cev"><button type="button" class="ana" id="u-kal" data-kaldik="${esc(n?.proje||"genel")}">Not bırak</button></div></div></section>
  <section class="hf"><div class="w"><div class="hb"><h2>${hafta?"Gelecek hafta":"Bu haftanın 3 hedefi"}</h2><p>${tr(son)} - ${bt}${say?", "+bit+"/"+say+" tamam":""}</p></div>${[1,2,3].map(i=>{const h=hedef(hafta,i);return h.m?`<div class="hd${h.ok?" ok":""}"><input type="checkbox" id="h-${i}" data-hok="${i}"${h.ok?" checked":""} aria-label="${esc(h.m)}"><button type="button" id="hd-${i}" data-hed="${i}">${esc(h.m)}</button></div>`:`<div class="hd"><span class="hn">${i}</span><button type="button" class="bosh" id="hd-${i}" data-hed="${i}">Hedef yaz</button></div>`}).join("")}${pz?`<button type="button" class="kal" id="h-gec" data-hgec="1">${hafta?"Bu haftaya dön":"Gelecek haftayı seçin"}</button>`:""}<button type="button" class="kal" id="u-oz" data-oz="1">Haftanın özeti</button></div></section>`;
  if(od&&document.activeElement===document.body)$(od)?.focus({preventScroll:true});
}
$("ust").addEventListener("click",e=>{const d=e.target.closest("button")?.dataset;if(!d)return;if(d.oz)return ozAc(new Date().getDay()===1?-1:0);if(d.kaldik)kaldikAc(d.kaldik);else if(d.hgec){hafta=1-hafta;ustCiz()}else if(d.hed){secHed={k:pzt(hafta),i:d.hed};const h=hedef(hafta,d.hed);$("hd-m").value=h.m||"";$("hd-ek").hidden=!h.m;$("hd-h").hidden=true;$("fh").showModal();$("hd-m").focus()}});
const hedYaz=x=>kaydet(()=>db.doc("haftalar/"+secHed.k).birlestir({h:{[secHed.i]:x}}),"hd-h");
$("ust").addEventListener("change",e=>{const i=e.target.dataset.hok;if(i){const ok=e.target.checked;kayit(()=>db.doc("haftalar/"+pzt(hafta)).birlestir({h:{[i]:{ok}}})).then(o=>{if(!o)ustCiz()})}});
$("f-hed").onsubmit=e=>{e.preventDefault();const m=$("hd-m").value.trim();if(m)hedYaz({m,ok:HF.find(x=>x.id===secHed.k)?.h?.[secHed.i]?.ok||false})};
$("hd-sil").onclick=()=>hedYaz({m:"",ok:false});

// Yol çizgisi: bitenler, bugün ve sıradakiler tek çizgide
function yolCiz(){
  if(document.body.dataset.gor!=="yol"){return}
  const gun=bugun(),bas=i=>B.find(b=>b.id===i)?.ad||"",ig=z=>{const d=new Date(z);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
  const gec=[...G.filter(g=>g.bitti).map(g=>({t:g.bitis?ig(g.bitis):g.tarih||gun,z:g.bitis||0,a:g.ad,y:[KIM[g.bitiren]&&g.bitiren?KIM[g.bitiren]+" bitirdi":"",bas(g.baslik)].filter(Boolean).join(", "),s:"bt k"+(g.bitiren||0)})),
    ...N.map(n=>({t:ig(n.zaman),z:n.zaman,a:n.m,y:(KIM[n.yazan]||"")+" kaldığı yeri yazdı, "+proAd(n.proje),s:"nt"})),...DU.map(x=>({t:ig(x.zaman),z:x.zaman,a:DUR[x.tur]+(x.not?": "+x.not:""),y:KIM[x.yazan]||"",s:"nt",d:x.id}))].sort((x,y)=>x.t.localeCompare(y.t)||x.z-y.z);
  const ac=G.filter(g=>!g.bitti),gk=ac.filter(g=>g.tarih&&g.tarih<gun),is=g=>({t:g.tarih,a:g.ad,y:[g.kim?KIM[g.kim]:"",bas(g.baslik)].filter(Boolean).join(", "),s:"",k:g.id});
  const ile=[...ac.filter(g=>g.tarih&&g.tarih>=gun).map(is),...(projeAcik()?PR:[]).filter(p=>p.teslim&&p.asama<3&&p.teslim>=gun).map(p=>({t:p.teslim,a:p.ad+" teslim",y:kalanYazi(p.teslim),s:"ts",p:p.id}))].sort((x,y)=>x.t.localeCompare(y.t)||(x.s==="ts")-(y.s==="ts"));
  const yok=ac.filter(g=>!g.tarih).length;let on="";
  const sat=L=>L.map(x=>{const y=x.t!==on;on=x.t;return `<li class="${x.s}"><time>${y?(x.t===gun?"Bugün":tr(x.t)):""}</time><i></i><div>${x.k||x.p||x.d?`<button type="button" ${x.k?`data-is="${esc(x.k)}"`:x.d?`data-durum="${esc(x.d)}"`:`data-pro="${esc(x.p)}"`}>${esc(x.a)}</button>`:`<b>${esc(x.a)}</b>`}<small>${esc(x.y)}</small></div></li>`}).join("");
  const g2=yolEski?gec:gec.slice(-8);
  $("yol").innerHTML=`<section class="a1"><div class="w"><h2>Yolumuz</h2><p class="yo">${G.filter(g=>g.bitti).length} iş bitti, ${ac.length} iş kaldı</p><button type="button" class="kal" id="y-oz" data-oz="1">Haftanın özeti</button>${gec.length>g2.length?`<button type="button" class="kal" data-eski="1">Daha eskiler</button>`:""}<ol class="yl">${sat(g2)}<li class="bg" id="y-bugun"><time></time><i></i><div><b>Buradasınız</b><small>${gk.length?gk.length+" iş gecikti":"Geciken iş yok"}</small></div></li>${(on="",sat(gk.map(g=>({...is(g),s:"gk"}))))}${(on="",sat(ile))}</ol>${yok?`<p class="not">Tarihi olmayan ${yok} iş çizgide görünmez.</p>`:""}</div></section>`;
}
$("yol").addEventListener("click",e=>{const b=e.target.closest("button"),d=b?.dataset;if(!d)return;if(d.is)isAc(d.is);else if(d.durum)durumAc(d.durum);else if(d.oz)ozAc(0);else if(d.eski){yolEski=true;yolCiz()}else if(d.pro)projeTik(d,b)});
function gorSec(a){document.body.dataset.gor=a;yolCiz();rafCiz();durCiz();scrollTo(0,0);if(a==="yol")$("y-bugun")?.scrollIntoView({block:"center"})}
$("sg").onclick=()=>gorSec("bugun");$("sekme").addEventListener("click",()=>{if(SEC)secKap()},true);let TUM=true;
// Ertele: geciken ya da bugünkü işin tarihini kaydırır
function ertele(k,n){const g=gorev(k);if(!g)return;const e=g.tarih;kayit(()=>db.doc("gorevler/"+k).update({tarih:gunEkle(n)})).then(o=>o&&geri(n===1?"Yarına ertelendi":"Haftaya ertelendi",()=>db.doc("gorevler/"+k).update({tarih:e})))}

// Sıradaki: tek iş önerir. Başkasına ait ya da başkası beklenen işler çıkmaz.
let neAt=[];
function neBul(){
  const m=ben(),gun=bugun(),yk=gunEkle(3),puan=g=>(g.bekle===m?100:0)+(g.tarih&&g.tarih<gun?60:g.tarih===gun?50:g.tarih&&g.tarih<=yk?20:0)+(g.kim===m?30:g.kim===3?15:0);
  const L=G.filter(g=>!g.bitti&&g.kim!==3-m&&(!g.bekle||g.bekle===m)).sort((a,b)=>puan(b)-puan(a)||(a.tarih||"9999").localeCompare(b.tarih||"9999")||(a.sira||0)-(b.sira||0));
  return L.find(g=>!neAt.includes(g.id))||(neAt=[],L[0])}
function neBaska(){const g=neBul();if(g)neAt.push(g.id);ciz()}
const neKart=g=>{const ad=adimL(g).find(a=>!a.ok),m=ben(),gun=bugun(),k=esc(g.id),n=g.bekle===m?KIM[3-m]+" seni bekliyor":g.tarih&&g.tarih<gun?"Gecikti, "+tr(g.tarih):g.tarih===gun?"Bugün":g.tarih===gunEkle(1)?"Yarın":g.tarih?tr(g.tarih):"Tarihi yok";
  return `<section class="a1 nek"><div class="w"><p class="ne-n">Sıradaki işin</p><button type="button" class="ne-b" id="ne-${k}" data-is="${k}">${esc(g.ad)}</button><p>${esc([n,B.find(b=>b.id===g.baslik)?.ad].filter(Boolean).join(", "))}</p>${ad?`<p class="nad"><b>Sıradaki adım:</b> ${esc(ad.m)}</p>`:""}<div class="cev"><button type="button" class="ana" id="ne-bit" data-nebit="${k}">Bitti</button><button type="button" id="ne-bas" data-nebas="1">Başka göster</button>${g.kim===m?"":`<button type="button" id="ne-al" data-neal="${k}">Ben yapıyorum</button>`}</div></div></section>`};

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
$("oz-h").onclick=()=>{$("fo").close();hafta=1;sekme("is");gorSec("hafta");ustCiz();$("ust").querySelector(".hf")?.scrollIntoView({block:"center"})};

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
  else if(d.bis){isAc(null,"yok",{ad:String(x.m).slice(0,80),baslik:"",bul:x.id})}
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
  DU.filter(x=>v(DUR[x.tur],x.not)).forEach(x=>e("Durum",DUR[x.tur]+(x.not?": "+x.not:""),(KIM[x.yazan]||"")+", "+nezaman(x.zaman),()=>durumAc(x.id)));
  M.filter(x=>v(x.metin)).reverse().forEach(x=>e("Sohbet",x.metin,(KIM[x.yazan]||"")+", "+nezaman(x.zaman),()=>{sekme("kon");altSec("soh");$("ms-"+x.id)?.scrollIntoView({block:"center"})}));
  $("ar-s").innerHTML=AR.length?`<p class="ar-n">${AR.length} sonuç</p>`+AR.slice(0,60).map((x,i)=>`<button type="button" data-ar="${i}"><small>${esc(x.tur)}</small><b>${esc(x.ad)}</b><span>${esc(x.alt)}</span></button>`).join(""):`<p class="sus">Bulunamadı. Sohbette sadece son 100 mesajda arar.</p>`}
$("ar-ac").onclick=()=>{$("ar-m").value="";araCiz();$("fa").showModal();$("ar-m").focus()};$("ar-m").oninput=araCiz;$("f-ara").onsubmit=e=>e.preventDefault();
$("ar-s").onclick=e=>{const i=e.target.closest("button")?.dataset.ar;if(i!==undefined){$("fa").close();AR[i].git()}};

// Fotoğraflar: telefonda küçültülür (konum bilgisi de silinir), veri tabanında ayrı durur
const FT=new Map,FURL=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;
async function kucult(dosya){
  let b;try{b=await createImageBitmap(dosya,{imageOrientation:"from-image"})}catch{b=await new Promise((o,h)=>{const i=new Image;i.onload=()=>o(i);i.onerror=h;i.src=URL.createObjectURL(dosya)})}
  const g=b.width||b.naturalWidth,y=b.height||b.naturalHeight;if(!g||!y)throw 0;
  for(const[u,k]of[[1280,.74],[1280,.6],[1024,.6],[800,.55],[640,.5]]){const o=Math.min(1,u/Math.max(g,y)),c=document.createElement("canvas");c.width=Math.round(g*o);c.height=Math.round(y*o);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);const d=c.toDataURL("image/jpeg",k);if(d.length<420000)return{d,oran:+(c.width/c.height).toFixed(3)}}
  throw 0}
async function fotoYaz(f){const id="f"+Date.now()+Math.random().toString(36).slice(2,7);FT.set(id,f.d);await db.doc("fotolar/"+id).set({d:f.d,zaman:Date.now(),yazan:ben()});return id}
const fotoSil=id=>id?setTimeout(()=>{FT.delete(id);db?.doc("fotolar/"+id).delete().catch(()=>{})},10000):0;
async function fotoGetir(id,n=0){if(FT.has(id))return FT.get(id);let d=null;try{d=await db?.foto(id)}catch{}
  if(d&&FURL.test(d)){FT.set(id,d);return d}if(n<4){await new Promise(o=>setTimeout(o,3000*(n+1)));return fotoGetir(id,n+1)}return null}
function fotoDoldur(kutu){kutu.querySelectorAll("img[data-foto]:not([src])").forEach(i=>{const id=i.dataset.foto;if(FT.has(id))i.src=FT.get(id);else fotoGetir(id).then(d=>{if(d)i.src=d;else i.alt="Fotoğraf yüklenemedi"})})}
async function fotoAc(id){const d=await fotoGetir(id);if(!d)return;$("ff-i").src=d;if(!$("ff").open)$("ff").showModal()}
$("ff").onclick=()=>$("ff").close();

// Durum bildirimi: biri fotoğraf ve kısa durum atar, diğeri uygulamaya girince karşısına çıkar
let DU=[],dFoto=null,gorId=null,gecDur=new Set;
const DUR={basladi:"Baskı başladı",surer:"Baskı sürüyor",bitti:"Baskı bitti",bozuk:"Baskı bozuldu",calis:"Üzerinde çalışıyorum",yardim:"Yardım lazım",haber:"Haber var"};
const baskida=x=>(x.tur==="basladi"||x.tur==="surer")&&!x.kapali;
const once2=z=>{const d=Math.round((Date.now()-z)/6e4);return d<1?"şimdi":d<60?d+" dk önce":d<1440&&gunu(z)===gunu(Date.now())?"bugün "+saat(z):nezaman(z)};
const kalanD=x=>{if(!x.bit)return"";const d=Math.round((x.bit-Date.now())/6e4);return d<=0?"bitmiş olmalı":(d>=60?Math.floor(d/60)+" sa ":"")+(d%60?d%60+" dk ":"")+"kaldı, "+saat(x.bit)};
const durumAktif=()=>DU.filter(x=>baskida(x)?Date.now()-x.zaman<3*864e5:Date.now()-x.zaman<864e5&&!x.kapali).sort((a,b)=>baskida(b)-baskida(a)||b.zaman-a.zaman).slice(0,3);
const durSat=x=>{const i=esc(x.id);return `<button type="button" class="du" id="du-${i}" data-durum="${i}">${x.foto?`<img data-foto="${esc(x.foto)}" alt="">`:`<i class="nk k${x.yazan}"></i>`}<span><b>${DUR[x.tur]||"Haber var"}</b>${x.not?`<em>${esc(x.not)}</em>`:""}<small>${KIM[x.yazan]||""}, ${baskida(x)&&x.bit?kalanD(x):once2(x.zaman)}</small></span></button>`};
function durumSerit(){const L=durumAktif();return L.length?`<section class="a1 dus"><div class="w">${L.map(durSat).join("")}</div></section>`:""}
function durCiz(){if(document.body.dataset.gor!=="durum")return;$("durum").innerHTML=`<section class="a1"><div class="w"><h2>Durumlar</h2><p class="yo">Baskılarınızın ve haberlerinizin geçmişi</p>${DU.map(durSat).join("")||`<p class="sus">Henüz durum yok. Sağ alttaki artıdan ilkini at.</p>`}</div></section>`;fotoDoldur($("durum"))}
$("durum").onclick=e=>{const d=e.target.closest("button")?.dataset;if(d?.durum)durumAc(d.durum)};
function durumYaz(){$("f-dur").reset();dFoto=null;$("d-on").innerHTML="";$("d-h").hidden=true;$("d-fy").textContent="Fotoğraf ekle";const P=projeAcik()?PR.filter(p=>p.asama<3):[];$("d-pro").innerHTML=`<option value="">Yok</option>`+P.map(p=>`<option value="${esc(p.id)}">${esc(p.ad)}</option>`).join("");$("d-prk").hidden=!P.length;durSur();$("fz").showModal()}
const durSur=()=>{const t=new FormData($("f-dur")).get("dtur");$("d-suk").hidden=!(t==="basladi"||t==="surer")};
$("d-tur").innerHTML=Object.entries(DUR).map(([k,a],i)=>`<label><input type="radio" name="dtur" value="${k}"${i?"":" checked"}><span>${a}</span></label>`).join("");$("d-tur").onchange=durSur;
$("d-foto").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;$("d-h").hidden=false;$("d-h").textContent="Fotoğraf hazırlanıyor";try{dFoto=await kucult(f);const i=new Image;i.src=dFoto.d;i.alt="Seçilen fotoğraf";$("d-on").replaceChildren(i);$("d-fy").textContent="Fotoğrafı değiştir";$("d-h").hidden=true}catch{$("d-h").textContent="Bu fotoğraf açılamadı. Başka bir fotoğraf dene."}};
$("f-dur").onsubmit=e=>{e.preventDefault();const v=new FormData(e.target),tur=v.get("dtur"),t=$("d-sure").value;let bit=0;if(!$("d-suk").hidden&&t){const[h,m]=t.split(":").map(Number),d=new Date;d.setHours(h,m,0,0);if(d<=new Date)d.setDate(d.getDate()+1);bit=+d}
  const f=dFoto;kaydet(async()=>{const foto=f?await fotoYaz(f):"";await db.collection("durumlar").doc().set({tur,not:$("d-not").value.trim(),proje:$("d-pro").value||"",bit,yazan:ben(),zaman:Date.now(),kapali:false,...(foto?{foto,oran:f.oran}:{})});haber(DUR[tur]+($("d-not").value.trim()?": "+$("d-not").value.trim():""),"durum")},"d-h")};
const gorulmemis=()=>{const m=ben();return m?DU.filter(x=>x.yazan===3-m&&!x.gor?.[m]&&!gecDur.has(x.id)&&Date.now()-x.zaman<7*864e5):[]};
function durumGel(){if(document.hidden||!db||document.querySelector("dialog[open]")||!$("kapi").hidden||document.activeElement?.matches("input:not([type=checkbox]),textarea"))return;const L=gorulmemis();if(L.length)durumAc(L[0].id)}
addEventListener("focusout",()=>setTimeout(durumGel,400));
function durumAc(i){gorId=i;durumGoster();if(!$("fg").open)$("fg").showModal()}
function durumGoster(){
  const x=DU.find(y=>y.id===gorId),m=ben();if(!x){if($("fg").open)$("fg").close();return}
  const n=gorulmemis().length,yeni=x.yazan!==m&&!x.gor?.[m],tel=TEL["tel"+(3-m)],wa="https://wa.me/"+tel+"?text="+encodeURIComponent("BAKİ, "+DUR[x.tur]+(x.not?": "+x.not:"")+"\n"+location.origin+location.pathname.replace("onizleme/",""));
  const cv=Object.entries(x.cevaplar||{}).sort((a,b)=>a[0].localeCompare(b[0]));
  $("g-i").innerHTML=`${x.foto?`<button type="button" class="gfo" data-buyut="${esc(x.foto)}" aria-label="Fotoğrafı büyüt"><img data-foto="${esc(x.foto)}" alt="Durum fotoğrafı" style="aspect-ratio:${+x.oran||1}"></button>`:""}<div class="di"><p class="kk"><i class="nk k${x.yazan}"></i>${KIM[x.yazan]||""}, ${once2(x.zaman)}${yeni&&n>1?`, ${n} yeni durum`:""}</p><h2>${DUR[x.tur]||"Haber var"}</h2>${x.not?`<p class="gno">${esc(x.not)}</p>`:""}${x.bit&&baskida(x)?`<p class="gka">${kalanD(x)}</p>`:""}${x.proje?`<p>${esc(proAd(x.proje))}</p>`:""}${cv.map(([,c])=>`<p class="gcv"><b>${KIM[c.k]||""}:</b> ${esc(c.m)}</p>`).join("")}${x.yazan===m?`<p class="sus" style="margin-top:12px">${x.gor?.[3-m]?KIM[3-m]+" gördü, "+nezaman(x.gor[3-m]):KIM[3-m]+" henüz görmedi"}</p>`:""}
  ${baskida(x)?`<div class="cev"><button type="button" data-gson="bitti">Baskı bitti</button><button type="button" data-gson="bozuk">Bozuldu</button>${x.bit?`<button type="button" data-guz="1">30 dk uzat</button>`:""}</div>`:""}
  <form id="f-cev"><input id="g-c" maxlength="200" autocomplete="off" aria-label="Cevabın" placeholder="Cevap yaz"><button type="submit">Gönder</button></form>
  <div class="cev">${yeni?`<button type="button" class="ana" data-ggor="1">Gördüm</button>${(x.tur==="yardim"?["Geliyorum","Seni arıyorum"]:["Eline sağlık"]).map(t=>`<button type="button" data-ghiz="${t}">${t}</button>`).join("")}`:`<button type="button" class="ana" data-gkap="1">Kapat</button>`}${x.yazan===m&&!x.gor?.[3-m]&&tel?`<a href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp'tan haber ver</a>`:""}${x.yazan===m?`<button type="button" data-gsil="1">Sil</button>`:""}</div></div>`;fotoDoldur($("g-i"));
  $("f-cev").onsubmit=e=>{e.preventDefault();const t=$("g-c").value.trim();if(t)cevapla(x,t)}}
const cevapla=(x,t)=>kayit(()=>db.doc("durumlar/"+x.id).birlestir({cevaplar:{["c"+Date.now()]:{k:ben(),m:t}},...(x.yazan!==ben()?{gor:{[ben()]:Date.now()}}:{})})).then(o=>{if(o)haber("Duruma cevap: "+t,"durum");return o});
$("fg").addEventListener("close",()=>{const x=DU.find(y=>y.id===gorId);if(x&&x.yazan!==ben()&&!x.gor?.[ben()])gecDur.add(x.id);gorId=null;setTimeout(durumGel,300)});
$("g-i").onclick=e=>{const d=e.target.closest("button")?.dataset,x=DU.find(y=>y.id===gorId);if(!d||!x)return;const y=v=>kayit(()=>db.doc("durumlar/"+x.id).birlestir(v));
  if(d.buyut)fotoAc(d.buyut);else if(d.gkap)$("fg").close();
  else if(d.ggor){gecDur.add(x.id);y({gor:{[ben()]:Date.now()}});$("fg").close()}
  else if(d.ghiz){gecDur.add(x.id);cevapla(x,d.ghiz);$("fg").close()}
  else if(d.gson){y({tur:d.gson,kapali:false,bit:0,sonz:Date.now()}).then(o=>o&&haber(DUR[d.gson]+(x.not?": "+x.not:""),"durum"))}
  else if(d.guz)y({bit:Math.max(x.bit,Date.now())+18e5});
  else if(d.gsil){const v=govde(x);kayit(()=>db.doc("durumlar/"+x.id).delete()).then(o=>{if(o){const t=fotoSil(x.foto);geri("Durum silindi",()=>{clearTimeout(t);return db.doc("durumlar/"+x.id).set(v)})}});$("fg").close()}};
setInterval(()=>{if(!document.hidden&&durumAktif().some(x=>x.bit&&baskida(x)))ciz()},60000);

// Artı düğmesi ve Daha menüsü
$("arti").onclick=()=>$("fe").showModal();$("daha").onclick=()=>$("fm").showModal();$("logob").onclick=()=>{sekme("is");gorSec("yol");scrollTo(0,0)};
$("fe").addEventListener("click",e=>{const a=e.target.closest("button")?.dataset.a;if(!a)return;$("fe").close();
  if(a==="is"){const p=document.body.dataset.sekme==="pro"&&PR.find(x=>x.id===ACP);isAc(null,p?p.baslik:"yok")}
  else if(a==="durum")durumYaz();else if(a==="fikir"){$("k-h").hidden=true;$("fd").showModal();$("k-metin").focus()}
  else if(a==="bul"){sekme("kon");altSec("bul");$("bu-m").focus()}else if(a==="not")kaldikAc(document.body.dataset.sekme==="pro"&&ACP||"genel");else if(a==="link")linkAc()});
$("fm").addEventListener("click",e=>{const b=e.target.closest("button,a");if(!b)return;const g=b.dataset.g;$("fm").close();if(g==="bil")return bilAc();if(g==="sec")return secAc();if(g==="tsil")return tumSil();if(g==="oz")return ozAc(new Date().getDay()===1?-1:0);if(g){sekme("is");gorSec(g)}});

// Bildirimler: metin telefonda şifrelenir, postacı (Cloudflare) sadece iletir. Anahtar Firebase'de durur.
const KOK=location.pathname.replace(/(onizleme\/)?(index\.html)?$/,"");
if("serviceWorker"in navigator){navigator.serviceWorker.register(KOK+"sw.js",{scope:KOK}).catch(()=>{});navigator.serviceWorker.addEventListener("message",e=>e.data?.git&&git(e.data.git))}
let POSTA=null,AB=[],bilOk=false,gitBek=(location.hash.match(/^#git=([a-z]+)$/)||[])[1]||"",postaBek="";
try{postaBek=decodeURIComponent((location.hash.match(/^#posta=(.+)$/)||[])[1]||"")}catch{}
if(location.hash)history.replaceState(null,"",location.pathname);
const PADR=/^https:\/\/[a-z0-9.-]+\.workers\.dev$/;
function git(g){if(g==="sohbet"||g==="kar"){sekme("kon");altSec(g==="sohbet"?"soh":"kar")}else{sekme("is");gorSec("bugun")}}
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),b64c=t=>Uint8Array.from(atob(t.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0)),utf=t=>new TextEncoder().encode(t);
const ekle8=(...p)=>{const o=new Uint8Array(p.reduce((n,x)=>n+x.length,0));let i=0;for(const x of p){o.set(x,i);i+=x.length}return o};
async function sifrele(a,metin){
  const S=crypto.subtle,ua=b64c(a.p256dh),eh={name:"ECDH",namedCurve:"P-256"},ks=await S.generateKey(eh,true,["deriveBits"]),as=new Uint8Array(await S.exportKey("raw",ks.publicKey));
  const ort=await S.deriveBits({name:"ECDH",public:await S.importKey("raw",ua,eh,false,[])},ks.privateKey,256),tuz=crypto.getRandomValues(new Uint8Array(16));
  const hk=async(m,salt,info,n)=>new Uint8Array(await S.deriveBits({name:"HKDF",hash:"SHA-256",salt,info},await S.importKey("raw",m,"HKDF",false,["deriveBits"]),n*8));
  const ikm=await hk(ort,b64c(a.auth),ekle8(utf("WebPush: info\0"),ua,as),32),cek=await hk(ikm,tuz,utf("Content-Encoding: aes128gcm\0"),16),non=await hk(ikm,tuz,utf("Content-Encoding: nonce\0"),12);
  const ct=new Uint8Array(await S.encrypt({name:"AES-GCM",iv:non},await S.importKey("raw",cek,"AES-GCM",false,["encrypt"]),ekle8(utf(metin),new Uint8Array([2]))));
  return ekle8(tuz,new Uint8Array([0,0,16,0,as.length]),as,ct)}
async function yetki(adres){
  const k=await crypto.subtle.importKey("jwk",POSTA.jwk,{name:"ECDSA",namedCurve:"P-256"},false,["sign"]),t=b64(utf('{"typ":"JWT","alg":"ES256"}'))+"."+b64(utf(JSON.stringify({aud:new URL(adres).origin,exp:Math.floor(Date.now()/1000)+43200,sub:"https://aarda21.github.io/Baki_Takip/"})));
  return "vapid t="+t+"."+b64(await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},k,utf(t)))+", k="+POSTA.pub}
async function gonder(a,veri){
  const r=await fetch(POSTA.url,{method:"POST",keepalive:true,headers:{"content-type":"text/plain"},body:JSON.stringify({adres:a.endpoint,yetki:await yetki(a.endpoint),govde:b64(await sifrele(a,JSON.stringify(veri)))})}),j=await r.json();
  if(j.kod===404||j.kod===410)db?.doc("abonelikler/"+a.id).delete().catch(()=>{});return j.kod||0}
// Diğerinin bütün telefonlarına gönderir. Olmazsa sessiz kalır, asıl kayıt zaten yapılmıştır.
function haber(m,g){if(!POSTA?.url||!POSTA.jwk)return;const veri={k:3-ben(),b:KIM[ben()],m:String(m).slice(0,180),g,t:g+Date.now()};AB.filter(a=>a.kim===3-ben()&&!(Date.now()-(a.acik||0)<40000)).forEach(a=>gonder(a,veri).catch(()=>{}))}
// Uygulama açıkken bu telefon "burada" diye işaretlenir, karşı taraf o sırada bildirim göndermez. Uygulamaya girince eski bildirimler de silinir.
let bilId="";
const burda=v=>{if(bilId&&db)db.doc("abonelikler/"+bilId).update({acik:v?Date.now():0}).catch(()=>{})};
async function bilTemiz(){try{(await(await navigator.serviceWorker.getRegistration(KOK))?.getNotifications()||[]).forEach(n=>n.close())}catch{}}
setInterval(()=>{if(!document.hidden)burda(1)},25000);
document.addEventListener("visibilitychange",()=>{burda(!document.hidden);if(!document.hidden)bilTemiz()});addEventListener("pagehide",()=>burda(0));bilTemiz();
const bilVar=()=>"Notification"in window&&"serviceWorker"in navigator&&"PushManager"in window;
const bilIs=()=>{try{return localStorage.getItem("baki-bil")==="1"}catch{return false}},bilYaz=x=>{try{localStorage.setItem("baki-bil",x)}catch{}};
const bekle10=p=>Promise.race([p,new Promise((_,h)=>setTimeout(()=>h(new Error("süre")),15000))]);
const aboneId=async e=>"a"+b64(await crypto.subtle.digest("SHA-256",utf(e))).slice(0,24);
async function aboneOl(){
  const sw=await bekle10(navigator.serviceWorker.ready),k=b64c(POSTA.pub);let a=await sw.pushManager.getSubscription();
  if(a&&b64(a.options.applicationServerKey||[])!==POSTA.pub){await a.unsubscribe();a=null}
  a=a||await bekle10(sw.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k}));
  const j=a.toJSON(),id=await aboneId(a.endpoint),v={kim:ben(),endpoint:a.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,zaman:Date.now()},es=AB.find(x=>x.id===id);
  if(!es||es.kim!==v.kim||es.auth!==v.auth)await db.doc("abonelikler/"+id).set(v);bilId=id;burda(!document.hidden);return{...v,id}}
async function aboneSil(){bilId="";if(!bilVar())return;const a=await(await navigator.serviceWorker.getRegistration(KOK))?.pushManager.getSubscription();if(a&&db)await db.doc("abonelikler/"+await aboneId(a.endpoint)).delete()}
const bilAcik=()=>bilVar()&&Notification.permission==="granted"&&bilIs();
function bilHazir(){if(postaBek&&db){const u=postaBek;postaBek="";bilAc(u)}if(gitBek&&db){git(gitBek);gitBek=""}if($("fbil").open)bilCiz();if(!bilOk&&POSTA?.pub&&bilAcik()){bilOk=true;aboneOl().catch(()=>{bilOk=false})}}
function bilSerit(){let z=0;try{z=+localStorage.getItem("baki-bilsonra")||0}catch{}
  return POSTA?.url&&bilVar()&&!bilAcik()&&Notification.permission!=="denied"&&Date.now()-z>3*864e5?`<section class="a1 dus"><div class="w bls"><b>Bildirimler bu telefonda kapalı</b><div class="cev"><button type="button" class="ana" id="bs-a" data-bil="ac">Bildirimleri aç</button><button type="button" id="bs-s" data-bil="sonra">Sonra</button></div></div></section>`:""}
function bilAc(u){$("b-dur").textContent=$("b-h2").textContent="";$("b-url").value=u||POSTA?.url||"";$("b-pos").open=!!u||!POSTA?.url;bilCiz();if(!$("fbil").open)$("fbil").showModal()}
function bilCiz(){
  const ios=/iPhone|iPad/.test(navigator.userAgent),ac=bilAcik();
  $("b-m").textContent=!POSTA?.url?"Önce postacı bağlanmalı. Aşağıdaki kurulumu bir kişi bir kez yapınca ikiniz için de çalışır.":!bilVar()?(ios?"iPhone'da bildirim için uygulama ana ekrandan açılmalı: Safari'de Paylaş, sonra Ana Ekrana Ekle. Oradaki simgeden girip buraya geri gel.":"Bu tarayıcı bildirimi desteklemiyor. Chrome ile aç."):Notification.permission==="denied"?"Bu telefonda bildirime izin verilmemiş. Telefonun ayarlarından bu uygulama için bildirimi aç.":ac?"Açık. "+KIM[3-ben()]+" mesaj, durum, soru, karar ya da sana iş yazınca telefonuna gelir.":"Kapalı. Açınca mesaj, durum, soru, karar ve sana yazılan işler telefonuna gelir.";
  const o=3-ben(),L=AB.filter(a=>a.kim===o);$("b-o").hidden=$("b-od").hidden=!POSTA?.url;$("b-od").hidden=!POSTA?.url||!L.length;$("b-od").textContent=KIM[o]+"'ya deneme gönder";if(o===1)$("b-od").textContent="Akif'e deneme gönder";
  $("b-o").textContent=L.length?KIM[o]+": bildirimi açık, "+L.length+" cihaz kayıtlı.":KIM[o]+": bildirimi henüz açmamış. Kendi telefonundan Bildirimleri aç demeli.";
  $("b-ac").hidden=!POSTA?.url||!bilVar()||ac||Notification.permission==="denied";$("b-den").hidden=$("b-kap").hidden=!ac||!POSTA?.url}
$("b-ac").onclick=async()=>{const h=$("b-dur");h.textContent="Açılıyor";try{if(await Notification.requestPermission()!=="granted"){h.textContent="İzin verilmedi.";return bilCiz()}await aboneOl();bilYaz("1");bilOk=true;h.textContent="Açıldı. Şimdi bir deneme gönder."}catch(e){h.textContent="Açılamadı ("+(e.name||"hata")+": "+String(e.message||"").slice(0,80)+")"}bilCiz();ciz()};
$("b-den").onclick=async()=>{const h=$("b-dur");h.textContent="Gönderiliyor";try{const k=await gonder(await aboneOl(),{k:ben(),b:"BAKİ",m:"Bildirimler çalışıyor",g:"is",t:"deneme",deneme:1});h.textContent=k>=200&&k<300?"Gönderildi, birazdan telefonuna düşer.":"Gitmedi (kod "+k+"). Bu kodu Claude'a yaz."}catch(e){h.textContent="Postacıya ulaşılamadı. Adresi ve interneti kontrol et."}};
$("b-od").onclick=async()=>{const h=$("b-h2"),o=3-ben(),L=AB.filter(a=>a.kim===o);h.textContent="Gönderiliyor";const K=await Promise.all(L.map(a=>gonder(a,{k:3-ben(),b:KIM[ben()],m:"Deneme: bildirim sana ulaştı",g:"is",t:"deneme"+Date.now(),deneme:1}).catch(()=>0)));
  h.textContent=K.some(k=>k>=200&&k<300)?"Gitti, "+KIM[o]+" telefonuna baksın."+(K.every(k=>k>=200&&k<300)?"":" Eski bir cihaza gitmedi (kod "+K.filter(k=>k<200||k>=300).join(", ")+")."):"Gitmedi (kod "+K.join(", ")+"). "+(K.some(k=>k===404||k===410)?KIM[o]+" bildirimi yeniden açmalı.":"Bu kodu Claude'a yaz.")};
$("b-kap").onclick=async()=>{bilYaz("0");await aboneSil().catch(()=>{});$("b-dur").textContent="Bu telefonda kapatıldı.";bilCiz();ciz()};
$("f-pos").onsubmit=async e=>{e.preventDefault();const h=$("b-dur"),url=$("b-url").value.trim().replace(/\/+$/,"");if(!PADR.test(url)){h.textContent="Adres https:// ile başlayıp workers.dev ile bitmeli.";return}
  h.textContent="Kaydediliyor";let v={url};if(!POSTA?.jwk){const k=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign"]),j=await crypto.subtle.exportKey("jwk",k.privateKey);v={url,pub:b64(await crypto.subtle.exportKey("raw",k.publicKey)),jwk:{kty:j.kty,crv:j.crv,x:j.x,y:j.y,d:j.d}}}
  const o=await kayit(()=>db.doc("ayarlar/posta").birlestir(v));h.textContent=o?"Postacı bağlandı.":yazi;if(o){POSTA={...POSTA,...v};$("b-pos").open=false;bilCiz();ciz()}};

// Sohbet: WhatsApp gibi yazışma. Son 100 mesaj gösterilir.
let M=[],okundu=0,yazdim=0,secMes=null;
const saat=z=>{const d=new Date(z);return String(d.getHours()).padStart(2,"0")+"."+String(d.getMinutes()).padStart(2,"0")};
const sohbette=()=>document.body.dataset.sekme==="kon"&&document.body.dataset.alt==="soh"&&!document.hidden&&!!db;
function rozet(){const m=ben(),y=M.filter(x=>x.yazan!==m&&x.zaman>okundu).length,b=K.filter(k=>!k.cevap&&k.yazan!==m).length;
  $("rozet").textContent=b||"";$("rozet").hidden=!(y+b);$("rozet").classList.toggle("nok",!b);$("r-soh").textContent=y;$("r-soh").hidden=!y;$("r-kar").textContent=b;$("r-kar").hidden=!b}
function sohbetBak(){if(sohbette()){const s=M.at(-1)?.zaman||0;if(s>okundu){okundu=s;if(ayar&&s>yazdim){yazdim=s;ayar.birlestir({sohbet:s}).catch(()=>{})}}}rozet()}
function sohbetCiz(){
  const m=ben(),dip=innerHeight+scrollY>=document.documentElement.scrollHeight-160;let g="";
  $("mesajlar").innerHTML=M.map(x=>{const d=gunu(x.zaman),b=d!==g?(g=d,`<p class="tar">${d===gunu(Date.now())?"Bugün":d}</p>`):"",i=esc(x.id);
    return b+`<div class="ms ${x.yazan===m?"be":"ot"} k${x.yazan===2?2:x.yazan===1?1:0}"><button type="button" id="ms-${i}" data-ms="${i}" aria-expanded="${secMes===x.id}">${x.foto?`<img data-foto="${esc(x.foto)}" alt="Fotoğraf" style="aspect-ratio:${+x.oran||1}">`:""}${x.metin?`<span>${esc(x.metin)}</span>`:""}<small>${saat(x.zaman)}</small></button>${secMes===x.id?`<div class="cev">${x.foto?`<button type="button" data-buyut="${esc(x.foto)}">Büyüt</button>`:""}${x.metin?`<button type="button" data-fikir="${i}">Fikir yap</button>`:""}${x.yazan===m?`<button type="button" data-mesil="${i}">Sil</button>`:""}</div>`:""}</div>`}).join("")||`<p class="sus">Henüz mesaj yok. İlk mesajı sen yaz.</p>`;
  fotoDoldur($("mesajlar"));
  if(sohbette()&&dip)scrollTo(0,document.documentElement.scrollHeight);sohbetBak();
}
function altSec(a){document.body.dataset.alt=a;$("a-kar").setAttribute("aria-pressed",a==="kar");$("a-soh").setAttribute("aria-pressed",a==="soh");$("a-bul").setAttribute("aria-pressed",a==="bul");bulCiz();if(a==="soh"){sohbetCiz();scrollTo(0,document.documentElement.scrollHeight)}else scrollTo(0,0);sohbetBak()}
$("a-kar").onclick=()=>altSec("kar");$("a-soh").onclick=()=>altSec("soh");$("a-bul").onclick=()=>altSec("bul");altSec("kar");
let sFoto=null;
$("s-foto").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;$("s-h").hidden=false;$("s-h").textContent="Fotoğraf hazırlanıyor";try{sFoto=await kucult(f);$("s-on").innerHTML="";const i=new Image;i.src=sFoto.d;i.alt="Gönderilecek fotoğraf";$("s-on").append(i);$("s-onk").hidden=false;$("s-h").hidden=true}catch{$("s-h").textContent="Bu fotoğraf açılamadı. Başka bir fotoğraf dene."}};
$("s-vaz").onclick=()=>{sFoto=null;$("s-onk").hidden=true};
$("f-soh").onsubmit=async e=>{e.preventDefault();const metin=$("s-metin").value.trim(),f=sFoto;if(!metin&&!f||!db)return;$("s-metin").value="";sFoto=null;$("s-onk").hidden=true;$("s-h").hidden=true;
  scrollTo(0,document.documentElement.scrollHeight);
  if(!await kayit(async()=>{const foto=f?await fotoYaz(f):"";await db.collection("mesajlar").doc().set({metin,yazan:ben(),zaman:Date.now(),...(foto?{foto,oran:f.oran}:{})});haber(metin||"Fotoğraf gönderdi","sohbet")})){$("s-metin").value=metin;if(f){sFoto=f;$("s-onk").hidden=false}$("s-h").textContent=yazi;$("s-h").hidden=false}};
$("mesajlar").addEventListener("click",e=>{const d=e.target.closest("button")?.dataset;if(!d)return;
  if(d.buyut)return fotoAc(d.buyut);
  if(d.ms){secMes=secMes===d.ms?null:d.ms;return sohbetCiz()}
  const x=M.find(y=>y.id===(d.fikir||d.mesil));if(!x)return;secMes=null;
  if(d.fikir)kayit(()=>db.collection("konular").doc().set({metin:String(x.metin).slice(0,500),tur:"fikir",yazan:x.yazan,zaman:Date.now(),cevap:""})).then(o=>{sohbetCiz();if(o)altSec("kar")});
  else{const v=govde(x);kayit(()=>db.doc("mesajlar/"+x.id).delete()).then(o=>{if(o){const t=fotoSil(x.foto);geri("Mesaj silindi",()=>{clearTimeout(t);return db.doc("mesajlar/"+x.id).set(v)})}})}});

// Sen yokken: son girişten beri diğerinin yaptıkları
let once=0,gelen={};
function ozet(){
  const m=ben(),o=3-m,e=$("yok");if(!once||!m||!gelen.gorevler||!gelen.konular){e.hidden=true;return}
  const b=G.filter(g=>g.bitti&&g.bitiren===o&&g.bitis>once).length,y=G.filter(g=>g.yazan===o&&g.sira>once).length,k=K.filter(x=>x.yazan===o&&x.zaman>once).length,c=K.filter(x=>x.yazan===m&&x.cevaplayan===o&&x.cevapZaman>once).length;
  const me=M.filter(x=>x.yazan===o&&x.zaman>once).length;
  const L=[me&&me+" mesaj attı",b&&b+" iş bitirdi",y&&y+" iş ekledi",k&&k+" şey yazdı",c&&c+" cevap verdi"].filter(Boolean);
  e.hidden=!L.length;e.textContent="Sen yokken "+KIM[o]+" "+L.join(", ")+".";
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&db){uzaktan();sohbetBak();durumGel()}if(document.hidden&&ayar&&ben())ayar.birlestir({son:Date.now()}).catch(()=>{})});
const kapi=m=>{$("kapi").hidden=false;$("g-h").textContent=m||""};
const HATA={"auth/wrong-password":"Parola yanlış.","auth/invalid-login-credentials":"Parola yanlış.","auth/missing-password":"Parolanı yaz.","auth/operation-not-allowed":"Firebase'de Email/Password girişi kapalı.","auth/invalid-credential":"Parola yanlış.","auth/too-many-requests":"Çok fazla deneme oldu. Biraz bekleyip tekrar dene.","auth/network-request-failed":"İnternet bağlantısı yok gibi görünüyor.","auth/user-disabled":"Bu hesap kapatılmış.","auth/user-not-found":"Bu kişi Firebase'de eklenmemiş."};
const hata=e=>HATA[e?.code]||"Giriş olmadı. Hata: "+(e?.code||e?.message||"bilinmiyor");
const YOL=/^(basliklar|gorevler|konular|projeler|haftalar|kaldik|linkler|bulusma|durumlar)\/[A-Za-z0-9_-]{1,60}$/;
function denetle(x){
  const L=x?.islemler;
  if(typeof x?.id!=="string"||!/^[A-Za-z0-9_-]{3,60}$/.test(x.id)||!Array.isArray(L)||!L.length||L.length>300)return false;
  return L.every(o=>o&&YOL.test(o.path)&&(o.op==="delete"||(["set","update"].includes(o.op)&&o.data&&typeof o.data==="object"&&!Array.isArray(o.data))));
}
async function uzaktan(){
  try{const x=await(await fetch("../claude/degisiklik.json?"+Date.now(),{cache:"no-store"})).json();const kd=k=>typeof k==="string"&&/^[A-Za-z0-9_-]{3,60}$/.test(k);if(kd(x.id)&&x.temizle?.once>0)await db.temizle(x.id,x.temizle.once);else if(kd(x.id)&&kd(x.geriyukle))await db.geriYukle(x.id,x.geriyukle);else if(x.id&&denetle(x))await db.uygula(x.id,x.islemler)}catch(e){console.warn("Uzak değişiklik uygulanamadı",e)}
}
$("m-yap").onclick=()=>{$("y-m").value="";$("y-h").hidden=true;$("fy").showModal()};
$("f-yap").onsubmit=async e=>{e.preventDefault();const h=m=>{$("y-h").textContent=m;$("y-h").hidden=false};let x;
  try{x=JSON.parse($("y-m").value)}catch{return h("Metin eksik ya da bozuk. Baştan sona kopyaladığından emin ol.")}
  // "is": işin adı, "baslik": "@Başlık adı" yazılabilir
  if(Array.isArray(x?.islemler))for(const o of x.islemler){
    if(o?.is){const g=G.filter(y=>y.ad===o.is);if(g.length!==1)return h("Bu adda iş bulunamadı: "+o.is);o.path="gorevler/"+g[0].id;delete o.is}
    if(typeof o?.data?.baslik==="string"&&o.data.baslik[0]==="@"){const b=B.find(y=>y.ad===o.data.baslik.slice(1));if(!b)return h("Bu adda başlık bulunamadı: "+o.data.baslik.slice(1));o.data.baslik=b.id}}
  if(!denetle(x))return h("Bu metin BAKİ listesine ait değil.");
  try{if(await db.uygula(x.id,x.islemler))kapat();else h("Bu değişiklik daha önce uygulanmış.")}catch{h("Uygulanamadı. İnterneti kontrol edip tekrar dene.")}};
$("m-kop").onclick=async()=>{
  const m=BB().map(b=>b.ad+" ["+b.id+"]\n"+isler(b.id).map(g=>(g.bitti?"[x] ":"[ ] ")+g.ad+" | "+(g.tarih||"tarih yok")+" | "+(g.kim?KIM[g.kim]:"kim belli değil")+" ["+g.id+"]").join("\n")).join("\n\n")+(K.length?"\n\nKonuşalım\n"+K.map(k=>(KIM[k.yazan]||"?")+", "+(TUR[k.tur]||"")+": "+k.metin+(k.cevap?" => "+CEV[k.cevap]+(k.gerekce?" ("+k.gerekce+")":""):" => cevap yok")+" ["+k.id+"]").join("\n"):"");
  try{await navigator.clipboard.writeText(m);$("m-kop").textContent="Kopyalandı"}catch{$("m-kop").textContent="Kopyalanamadı"}setTimeout(()=>$("m-kop").textContent="Listeyi kopyala",2500)};

sekme("is");gorSec("bugun");ciz();
if(!ayarlar.apiKey)kapi("Firebase bilgileri henüz eklenmedi.");
else{
  const v=baslat(ayarlar);let kes=[];kapi("Açılıyor");
  // Firebase e-posta ister; kişisel adres yerine projenin kendi adıyla sabit adres kullanılır.
  const secili=()=>new FormData($("f-gir")).get("kim"),adres=k=>k+"@baki-takip.firebaseapp.com";
  const sec=()=>{$("g-e").value=secili()||"";$("g-l").firstChild.data=AD[secili()]?AD[secili()]+" için parola":"Parola"};
  document.querySelectorAll("[name=kim]").forEach(x=>{x.checked=x.value===eski;x.onchange=()=>{sec();$("g-h").textContent="";$("g-p").value="";$("g-p").focus()}});sec();
  $("f-gir").onsubmit=async e=>{e.preventDefault();$("g-h").textContent="Giriş yapılıyor";try{await v.giris(adres(secili()),$("g-p").value);$("g-p").value=""}catch(x){$("g-h").textContent=hata(x)}};
  $("m-cik").onclick=async()=>{await aboneSil().catch(()=>{});v.cikis()};
  v.kullanici(async u=>{
    kes.forEach(f=>f());kes=[];kapat();
    if(!u){db=null;ayar=null;B=[];G=[];K=[];M=[];PR=[];N=[];HF=[];LN=[];BL=[];DU=[];AB=[];YD=[];SEC=null;POSTA=null;bilOk=false;bilId="";gecDur=new Set;FT.clear();neAt=[];hafta=0;ACP=null;okundu=0;yazdim=0;TEL={};once=0;sohbetCiz();altSec("kar");gelen={};konuCiz();ozet();sekme("is");hazir=false;yazi="";ciz();$("f-gir").hidden=false;kapi();return}
    db=v;kisi(kimMi(u.email));$("kapi").hidden=true;$("f-gir").hidden=true;
    const gel={},gec=setTimeout(()=>{yazi=B.length?"Son kaydedilen liste görünüyor, güncel olmayabilir.":"Liste henüz açılamadı. İnterneti kontrol et.";ciz()},10000);
    const dinle=(ad,yaz)=>kes.push(db.collection(ad).onSnapshot(s=>{
      if(s.metadata.fromCache&&!s.docs.length)return;
      yaz(s.docs.map(d=>({...d.data(),id:d.id})));if(!s.metadata.fromCache)gel[ad]=1;
      if(gel.basliklar&&gel.gorevler&&!hazir){clearTimeout(gec);yazi="";hazir=true}
      if(hazir&&/^(Son|Liste)/.test(yazi))yazi="";
      ciz()},e=>{clearTimeout(gec);yazi=e?.code==="permission-denied"?"Bu hesabın listeyi görme izni yok. Firebase kurallarını kontrol et.":"Ortak listeyle bağlantı koptu. Sayfayı yenile.";ciz()}));
    dinle("basliklar",x=>B=x);dinle("gorevler",x=>{G=x;gelen.gorevler=1;ozet()});dinle("konular",x=>{K=x;gelen.konular=1;konuCiz();ozet()});
    dinle("ayarlar",x=>{TEL=x.find(y=>y.id==="ortak")||{};POSTA=x.find(y=>y.id==="posta")||null;konuCiz();bilHazir()});dinle("yedekler",x=>YD=x);kes.push(db.son("abonelikler",30,s=>{AB=s.docs.map(d=>({...d.data(),id:d.id}));if($("fbil").open)bilCiz()},()=>{}));
    dinle("projeler",x=>PR=x);dinle("haftalar",x=>HF=x);dinle("linkler",x=>{LN=x;rafCiz()});dinle("bulusma",x=>{BL=x;bulCiz()});
    kes.push(db.son("durumlar",60,s=>{DU=s.docs.map(d=>({...d.data(),id:d.id}));ciz();durCiz();if($("fg").open)durumGoster();else durumGel()},()=>{}));
    kes.push(db.son("kaldik",100,s=>{N=s.docs.map(d=>({...d.data(),id:d.id}));ciz()},()=>{}));
    kes.push(db.son("mesajlar",100,s=>{M=s.docs.map(d=>({...d.data(),id:d.id})).reverse();sohbetCiz();ozet()},()=>{}));
    ayar=db.doc("kisiler/"+u.uid);
    try{const s=await ayar.get(),x=s.exists?s.data():{};once=x.son||0;okundu=Math.max(okundu,x.sohbet||0);yazdim=okundu;sohbetBak();konuCiz();ozet();ayar.birlestir({son:Date.now()}).catch(()=>{})}catch{}
    uzaktan();
  });
}
