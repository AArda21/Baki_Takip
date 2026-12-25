// Firebase ile konuşan tek dosya. Değişince: npm install && npm run derle
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from "firebase/auth";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, collection, getDoc, getDocFromCache, getDocsFromServer, setDoc, updateDoc, deleteDoc, onSnapshot, runTransaction, query, orderBy, limit } from "firebase/firestore";

export function baslat(ayar) {
  const app = initializeApp(ayar), auth = getAuth(app);
  auth.languageCode = "tr";
  const fs = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  // İnternet yokken yazma sırada bekler; ekran donmasın diye 3 saniyeden sonra devam edilir.
  const yaz = p => Promise.race([p, new Promise(r => setTimeout(r, 3000))]);
  const belge = yol => {
    const r = doc(fs, yol);
    return {
      get: async () => { const s = await getDoc(r); return { exists: s.exists(), data: () => s.data(), metadata: s.metadata }; },
      set: d => yaz(setDoc(r, d)), birlestir: d => yaz(setDoc(r, d, { merge: true })), update: d => yaz(updateDoc(r, d)), delete: () => yaz(deleteDoc(r)),
    };
  };
  return {
    kullanici: f => onAuthStateChanged(auth, f),
    giris: (e, p) => signInWithEmailAndPassword(auth, e, p),
    sifre: e => sendPasswordResetEmail(auth, e),
    cikis: () => signOut(auth),
    doc: belge,
    collection: ad => ({
      doc: () => belge(ad + "/" + doc(collection(fs, ad)).id),
      onSnapshot: (f, h) => onSnapshot(collection(fs, ad), { includeMetadataChanges: true }, f, h),
    }),
    // Son n kayıt (sohbet için), zamana göre yeniden eskiye
    son: (ad, n, f, h) => onSnapshot(query(collection(fs, ad), orderBy("zaman", "desc"), limit(n)), { includeMetadataChanges: true }, f, h),
    // Fotoğraf: önce telefondaki kopya, yoksa internetten
    foto: async id => { const r = doc(fs, "fotolar/" + id); let s; try { s = await getDocFromCache(r); } catch { s = await getDoc(r); } if (!s.exists()) s = await getDoc(r); return s.exists() ? s.data().d : null; },
    // İşleri temizle: `once` anından eski işler önce yedekler/{kimlik} içine yazılır, sonra silinir. Bir kez çalışır.
    temizle: async (kimlik, once) => {
      const im = doc(fs, "uygulanan/" + kimlik);
      if ((await getDoc(im)).exists()) return false;
      const L = (await getDocsFromServer(collection(fs, "gorevler"))).docs.filter(d => (d.data().sira || 0) < once);
      return runTransaction(fs, async t => {
        if ((await t.get(im)).exists()) return false;
        const isler = {};
        for (const d of L) { const s = await t.get(d.ref); if (s.exists()) isler[d.id] = s.data(); }
        t.set(doc(fs, "yedekler/" + kimlik), { zaman: Date.now(), isler });
        for (const id in isler) t.delete(doc(fs, "gorevler/" + id));
        t.set(im, { zaman: Date.now(), adet: Object.keys(isler).length });
        return true;
      });
    },
    // Toplu silme: işler önce yedeğe yazılır, sonra silinir. Yedeğin kimliğini verir.
    topluSil: ids => runTransaction(fs, async t => {
      const isler = {};
      for (const id of ids) { const s = await t.get(doc(fs, "gorevler/" + id)); if (s.exists()) isler[id] = s.data(); }
      const y = "s" + Date.now();
      t.set(doc(fs, "yedekler/" + y), { zaman: Date.now(), isler });
      for (const id in isler) t.delete(doc(fs, "gorevler/" + id));
      return y;
    }),
    geriAl: yedek => runTransaction(fs, async t => {
      const r = doc(fs, "yedekler/" + yedek), y = await t.get(r); if (!y.exists()) return false;
      for (const [id, d] of Object.entries(y.data().isler)) t.set(doc(fs, "gorevler/" + id), d);
      t.delete(r);
      return true;
    }),
    // Yedekteki işleri geri getirir.
    geriYukle: (kimlik, yedek) => runTransaction(fs, async t => {
      const im = doc(fs, "uygulanan/" + kimlik);
      if ((await t.get(im)).exists()) return false;
      const y = await t.get(doc(fs, "yedekler/" + yedek)); if (!y.exists()) return false;
      for (const [id, v] of Object.entries(y.data().isler)) t.set(doc(fs, "gorevler/" + id), v);
      t.set(im, { zaman: Date.now() });
      return true;
    }),
    // Toplu değişiklik: ya hepsi yazılır ya hiçbiri. Aynı kimlik ikinci kez uygulanmaz.
    uygula: (kimlik, islemler) => runTransaction(fs, async t => {
      const im = doc(fs, "uygulanan/" + kimlik);
      if ((await t.get(im)).exists()) return false;
      for (const o of islemler) {
        const r = doc(fs, o.path);
        if (o.op === "delete") t.delete(r); else if (o.op === "set") t.set(r, o.data); else t.set(r, o.data, { merge: true });
      }
      t.set(im, { zaman: Date.now() });
      return true;
    }),
  };
}
