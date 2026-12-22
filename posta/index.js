// BAKİ postacısı: şifreli bildirimi uygulamadan alır, telefonun bildirim sunucusuna iletir.
// İçeriği okuyamaz, hiçbir şey saklamaz. Şifre ya da gizli bilgi içermez.
const UYGULAMA = "https://aarda21.github.io";
const izinli = u => u.protocol === "https:" && (u.hostname === "fcm.googleapis.com" || (u.hostname === "jmt17.google.com" && u.pathname.startsWith("/fcm/")) || /\.(push\.apple\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/.test(u.hostname));

export default {
  async fetch(istek) {
    const cors = { "access-control-allow-origin": UYGULAMA, "access-control-allow-methods": "POST", "access-control-allow-headers": "content-type", "access-control-max-age": "86400", vary: "origin" };
    const cevap = (durum, kod) => new Response(JSON.stringify({ durum, kod }), { status: kod === undefined ? 400 : 200, headers: { ...cors, "content-type": "application/json" } });
    if (istek.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (istek.method === "GET") {
      const adres = new URL(istek.url).origin;
      return new Response(`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BAKİ postacısı</title><style>body{font:20px/1.45 system-ui;margin:0;min-height:100vh;display:grid;place-content:center;padding:24px;background:#14213D;color:#FBF7EB}a{display:block;margin:20px 0;padding:16px;border-radius:30px;background:#FBF7EB;color:#14213D;text-align:center;font-weight:700;text-decoration:none}code{user-select:all;overflow-wrap:anywhere}</style><h1>Postacı hazır</h1><p>Son adım: aşağıdaki düğmeye bas ve uygulamada Kaydet de.</p><a href="${UYGULAMA}/Baki_Takip/#posta=${encodeURIComponent(adres)}">BAKİ'ye bağla</a><p>Ya da bu adresi uygulamada Daha, Bildirimler kısmına yapıştır:<br><code>${adres}</code></p></html>`, { headers: { "content-type": "text/html;charset=utf-8" } });
    }
    if (istek.method !== "POST" || istek.headers.get("origin") !== UYGULAMA) return cevap("izin yok");
    try {
      const metin = await istek.text();
      if (metin.length > 9000) return cevap("çok uzun");
      const { adres, yetki, govde } = JSON.parse(metin), u = new URL(adres);
      if (!izinli(u) || !/^vapid t=[\w.-]+, ?k=[\w-]+$/.test(yetki)) return cevap("adres izinli değil");
      const veri = Uint8Array.from(atob(govde.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
      const r = await fetch(u, { method: "POST", redirect: "manual", body: veri, headers: { authorization: yetki, ttl: "86400", urgency: "high", "content-encoding": "aes128gcm", "content-type": "application/octet-stream" } });
      return cevap((await r.text()).slice(0, 200), r.status);
    } catch (e) { return cevap("hata"); }
  },
};
