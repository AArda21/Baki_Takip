# BAKİ yol haritası

Akif ile Batu'nun ortak iş listesi. Batu ile Konuşalım bölümünde fikir, soru ve kararlar tutulur. Sayfa GitHub Pages'te, liste Firebase'de durur.

## Kurulum (bir kere)

1. **Firebase projesi:** console.firebase.google.com adresinde proje aç. Google Analytics gerekmez.
2. **Hesaplar:** Authentication > Sign-in method > Email/Password seçeneğini aç. Users kısmından `akif@baki-takip.firebaseapp.com` ve `batu@baki-takip.firebaseapp.com` kullanıcılarını ekle (gerçek posta kutusu değildir, sadece giriş adıdır). Settings > User actions kısmında yeni kayıt olmayı (create) kapat.
3. **Veri tabanı:** Firestore Database > Create database. Production mode, konum Avrupa.
4. **Kurallar:** Firestore > Rules kısmına `firestore.rules` içeriğini yapıştır. Publish'e bas.
5. **Ayar:** Project settings > Your apps > Web (`</>`) ile uygulama ekle. Çıkan `firebaseConfig` değerlerini `ayar.js` dosyasına yaz.
6. **Yayın:** GitHub'da Settings > Pages > Deploy from a branch > `main` / root.

## Dosyalar

- `index.html` görünüş, `app.js` davranış, `ayar.js` Firebase bilgileri
- `kaynak/veri.js` Firebase bağlantısı. Değişirse `npm install && npm run derle` ile `veri.js` yenilenir.
- `claude/degisiklik.json` Claude'un uzaktan yaptığı liste değişiklikleri. Sayfayı açan ilk kişi uygular. Depo herkese açık olduğu için buraya özel bilgi yazılmaz.

## Yedek

`yedek-calisan-surum` dalı, Projeler ve Sohbet eklenmeden önceki (22 Aralık 2026) çalışan sürümdür. Geri dönmek için `main` o haline getirilir; liste Firebase'de durduğu için silinmez.

`ana-surum-22-aralik` dalı, Projeler ve Sohbet'li beğenilen ana sürümdür.

## Önizleme

Yeni özellikler önce `onizleme/` klasöründe denenir: https://aarda21.github.io/Baki_Takip/onizleme/. Aynı Firebase listesini kullanır. Beğenilirse ana sürüme taşınır, beğenilmezse klasör silinir.

## Bildirimler

`posta/` küçük bir Cloudflare Worker. Uygulama bildirimi telefonda şifreler, postacı sadece iletir. Adresi ve anahtar Firestore `ayarlar/posta` içinde durur, bu depoda durmaz. Telefon kayıtları `abonelikler` içindedir.
