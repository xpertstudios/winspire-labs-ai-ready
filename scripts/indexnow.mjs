// Sends every page in public/sitemap.xml to IndexNow (Bing, Yandex, Seznam, Naver and others).
// Run after a change is live on the site: `bun run indexnow`.
// The key is public by design: IndexNow checks it at https://winspirelabs.com/<key>.txt.
import { readdirSync, readFileSync } from "node:fs";

const HOST = "winspirelabs.com";
const keyFile = readdirSync("public").find((name) => /^[a-f0-9]{32}\.txt$/.test(name));
if (!keyFile) throw new Error("No IndexNow key file (32 hex characters + .txt) in public/");
const key = readFileSync(`public/${keyFile}`, "utf8").trim();

const urlList = [...readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => match[1].trim())
  .filter((url) => new URL(url).host === HOST);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList }),
});

// 200 = received, 202 = received and the key is still being checked; anything else is a problem.
console.log(`IndexNow: ${response.status} ${response.statusText} for ${urlList.length} URLs`);
if (response.status !== 200 && response.status !== 202) {
  console.log(await response.text());
  process.exitCode = 1;
}
