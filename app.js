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
let B=[],G=[],db=null,hazir=false,yazi="";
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
$("liste").addEventListener("change",e=>{const k=e.target.dataset.bit;if(k){const v=e.target.checked;kayit(()=>db.doc("gorevler/"+k).update({bitti:v})).then(o=>{if(!o)ciz()})}});
$("liste").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.kim){const g=gorev(d.kim);if(g)kayit(()=>db.doc("gorevler/"+d.kim).update({kim:((g.kim||0)+1)%4}))}
  else if(d.is)isAc(d.is);else if(d.ekle)isAc(null,d.ekle);else if(d.bas)basAc(d.bas)});

let acik=null;
const emin=(b,ilk)=>{b.classList.remove("emin");b.textContent=ilk};
function isAc(k,b,v){
  const g=v||(k?gorev(k):{baslik:b});if(!g)return;acik={tip:"is",k:k||null,b};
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
const kapat=()=>{for(const i of["fi","fb","fy"])if($(i).open)$(i).close()};
for(const i of["fi","fb"])$(i).addEventListener("close",()=>acik=null);
document.querySelectorAll("[data-kapat]").forEach(b=>b.onclick=kapat);
let mesgul=false;
async function kaydet(f,h){if(mesgul)return;mesgul=true;const o=await kayit(f);mesgul=false;if(o)kapat();else{$(h).textContent=yazi;$(h).hidden=false}}
$("f-is").onsubmit=e=>{e.preventDefault();const v=isDeg(),k=acik?.k;if(!v.ad)return;
  kaydet(()=>k?db.doc("gorevler/"+k).update(v):db.collection("gorevler").doc().set({...v,bitti:false,sira:Date.now()}),"i-h")};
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
function kisi(k){if(!AD[k])return;kok.dataset.kisi=k;$("ben").textContent=AD[k];$("ben").setAttribute("aria-label",AD[k]+", değiştir");try{localStorage.setItem("baki-kisi",k)}catch{}}
const sor=()=>{if(!$("sec").open&&!acik)$("sec").showModal()};
try{eski=localStorage.getItem("baki-kisi")}catch{}
kisi(eski);$("ben").onclick=sor;
for(const[b,k]of[["sa","akif"],["sb","batu"]])$(b).onclick=()=>{kisi(k);$("sec").close();if(ayar)ayar.set({kisi:k}).catch(()=>{})};
ciz();

const kapi=m=>{$("kapi").hidden=false;$("g-h").textContent=m||""};
const HATA={"auth/invalid-credential":"E-posta ya da parola yanlış.","auth/too-many-requests":"Çok fazla deneme oldu. Biraz bekleyip tekrar dene.","auth/network-request-failed":"İnternet bağlantısı yok gibi görünüyor.","auth/user-disabled":"Bu hesap kapatılmış.","auth/invalid-email":"E-posta adresi hatalı."};
const hata=e=>HATA[e?.code]||"Olmadı, tekrar dene.";
const YOL=/^(basliklar|gorevler)\/[A-Za-z0-9_-]{1,60}$/;
function denetle(x){
  const L=x?.islemler;
  if(typeof x?.id!=="string"||!/^[A-Za-z0-9_-]{3,60}$/.test(x.id)||!Array.isArray(L)||!L.length||L.length>300)return false;
  return L.every(o=>o&&YOL.test(o.path)&&(o.op==="delete"||(["set","update"].includes(o.op)&&o.data&&typeof o.data==="object"&&!Array.isArray(o.data))));
}
async function uzaktan(){
  try{const x=await(await fetch("claude/degisiklik.json",{cache:"no-store"})).json();if(x.id&&denetle(x))await db.uygula(x.id,x.islemler)}catch(e){console.warn("Uzak değişiklik uygulanamadı",e)}
}
$("m-yap").onclick=()=>{$("y-m").value="";$("y-h").hidden=true;$("fy").showModal()};
$("f-yap").onsubmit=async e=>{e.preventDefault();const h=m=>{$("y-h").textContent=m;$("y-h").hidden=false};let x;
  try{x=JSON.parse($("y-m").value)}catch{return h("Metin eksik ya da bozuk. Baştan sona kopyaladığından emin ol.")}
  if(!denetle(x))return h("Bu metin BAKİ listesine ait değil.");
  try{if(await db.uygula(x.id,x.islemler))kapat();else h("Bu değişiklik daha önce uygulanmış.")}catch{h("Uygulanamadı. İnterneti kontrol edip tekrar dene.")}};
$("m-kop").onclick=async()=>{
  const m=B.map(b=>b.ad+" ["+b.id+"]\n"+isler(b.id).map(g=>(g.bitti?"[x] ":"[ ] ")+g.ad+" | "+(g.tarih||"tarih yok")+" | "+(g.kim?KIM[g.kim]:"kim belli değil")+" ["+g.id+"]").join("\n")).join("\n\n");
  try{await navigator.clipboard.writeText(m);$("m-kop").textContent="Kopyalandı"}catch{$("m-kop").textContent="Kopyalanamadı"}setTimeout(()=>$("m-kop").textContent="Listeyi kopyala",2500)};

if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
if(!ayarlar.apiKey)kapi("Firebase bilgileri henüz eklenmedi.");
else{
  const v=baslat(ayarlar);let kes=[];kapi("Açılıyor");
  $("f-gir").onsubmit=async e=>{e.preventDefault();$("g-h").textContent="Giriş yapılıyor";try{await v.giris($("g-e").value.trim(),$("g-p").value);$("g-p").value=""}catch(x){$("g-h").textContent=hata(x)}};
  $("g-u").onclick=async()=>{const e=$("g-e").value.trim();if(!e){$("g-h").textContent="Önce e-postanı yaz.";return}try{await v.sifre(e);$("g-h").textContent="Yenileme bağlantısı e-postana gönderildi."}catch(x){$("g-h").textContent=hata(x)}};
  $("m-cik").onclick=()=>v.cikis();
  v.kullanici(async u=>{
    kes.forEach(f=>f());kes=[];kapat();
    if(!u){db=null;ayar=null;B=[];G=[];hazir=false;yazi="";ciz();$("f-gir").hidden=false;kapi();return}
    db=v;$("kapi").hidden=true;$("f-gir").hidden=true;
    const gel={},gec=setTimeout(()=>{yazi=B.length?"Son kaydedilen liste görünüyor, güncel olmayabilir.":"Liste henüz açılamadı. İnterneti kontrol et.";ciz()},10000);
    const dinle=(ad,yaz)=>kes.push(db.collection(ad).onSnapshot(s=>{
      if(s.metadata.fromCache&&!s.docs.length)return;
      yaz(s.docs.map(d=>({...d.data(),id:d.id})));if(!s.metadata.fromCache)gel[ad]=1;
      if(gel.basliklar&&gel.gorevler&&!hazir){clearTimeout(gec);yazi="";hazir=true}
      if(hazir&&/^(Son|Liste)/.test(yazi))yazi="";
      ciz()},e=>{clearTimeout(gec);yazi=e?.code==="permission-denied"?"Bu hesabın listeyi görme izni yok. Firebase kurallarını kontrol et.":"Ortak listeyle bağlantı koptu. Sayfayı yenile.";ciz()}));
    dinle("basliklar",x=>B=x);dinle("gorevler",x=>G=x);
    ayar=db.doc("kisiler/"+u.uid);
    try{const s=await ayar.get(),k=s.exists&&s.data().kisi;if(AD[k])kisi(k);else sor()}catch{if(!AD[eski])sor()}
    uzaktan();
  });
}
