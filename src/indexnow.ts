// IndexNow ping, sent once per batch by the Worker itself on the first live request after a deploy
// (IndexNow is blocked from cloud editing sessions, so the site pings from Cloudflare instead).
// To ping new or changed URLs: replace BATCH.id with a new unique id and list the paths, then push.
// Each batch id is recorded in D1 table indexnow_pings (batch, sent_at, status): sent once on success (200/202),
// otherwise retried at most hourly. Endpoints are tried in order (Bing, indexnow.org, Yandex) until one accepts.
const HOST = "snacksdistributionwholesale.com";
const KEY = "2fdb2b6ee3092ca351f4f729bdbb6936";
export const BATCH: { id: string; paths: string[] } = {
  id: "2026-12-30-seo-pickup-2",
  paths: [
    "/",
    "/brands",
    "/brand/chupa-chups",
    "/brand/takis",
    "/brand/halal-lollies",
    "/brand/american-lollies",
    "/wholesale/perth",
    "/wholesale/adelaide",
    "/wholesale/melbourne",
    "/wholesale/victoria",
    "/wholesale/western-australia",
    "/wholesale/south-australia",
    "/p/nuga-soft-nougat-bar-almond-70g",
    "/p/nuga-soft-nougat-bar-caramel-70g",
    "/p/nuga-soft-nougat-bar-red-fruits-and-honey-70g",
    "/p/cinnamon-bun-cookie-dough-theatre-box-88g",
    "/p/cookie-dough-cinnamon-bun-bites-theatre-box-88g",
    "/p/arizona-rx-energy-herbal-tonic-680ml",
    "/p/witors-bianco-cuore-milk-chocolate-with-cereals-125g",
    "/p/wrigleys-5-gum-blueberry-32g",
    "/p/finetime-jersey-caramels-850g",
    "/p/sweet-world-bulk-jersey-caramels-8kg",
    "/p/jersey-caramel-bulk-8kg"
  ],
};

let checked = false;
const ENDPOINTS = ["https://www.bing.com/indexnow", "https://api.indexnow.org/indexnow", "https://yandex.com/indexnow"];
const RETRY_MS = 60 * 60 * 1000; // a failed batch is retried at most once an hour

export function pingIndexNowOnce(db: D1Database, url: URL, waitUntil: (p: Promise<unknown>) => void): void {
  if (checked || url.hostname !== HOST || !BATCH.paths.length) return;
  checked = true;
  waitUntil((async () => {
    await db.exec("CREATE TABLE IF NOT EXISTS indexnow_pings (batch TEXT PRIMARY KEY, sent_at TEXT, status INTEGER)");
    const row = await db.prepare("SELECT sent_at, status FROM indexnow_pings WHERE batch = ?").bind(BATCH.id).first<{ sent_at: string; status: number | null }>();
    if (row && (row.status === 200 || row.status === 202 || Date.now() - Date.parse(row.sent_at) < RETRY_MS)) return;
    const now = new Date().toISOString();
    await db.prepare("INSERT INTO indexnow_pings (batch, sent_at) VALUES (?, ?) ON CONFLICT(batch) DO UPDATE SET sent_at = excluded.sent_at").bind(BATCH.id, now).run();
    const body = JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: BATCH.paths.map((p) => `https://${HOST}${p}`) });
    let status = 0;
    for (const ep of ENDPOINTS) {
      try {
        const res = await fetch(ep, { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body });
        status = res.status;
      } catch { status = -1; }
      if (status === 200 || status === 202) break;
    }
    await db.prepare("UPDATE indexnow_pings SET status = ? WHERE batch = ?").bind(status, BATCH.id).run();
  })().catch(() => {}));
}
