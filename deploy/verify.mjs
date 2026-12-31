import { readFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";

const html = await readFile("build/index.html", "utf8");
const bundle = html.match(/src="(\/assets\/index-[\w-]+\.js)"/)?.[1];
if (!bundle) throw new Error("Missing JavaScript bundle in build/index.html");

async function check(path) {
  const response = await fetch(new URL(path, "https://joshduck.com"), {
    signal: AbortSignal.timeout(12000)
  });
  const body = await response.text();
  const current = path === bundle
    ? response.headers.get("content-type")?.includes("javascript")
    : body.includes(bundle);
  const details = ["server", "x-cache", "cf-cache-status", "age", "last-modified"]
    .filter(key => response.headers.has(key))
    .map(key => key + "=" + response.headers.get(key)).join(", ");
  const status = response.ok ? (current ? "current" : "unexpected content") : "failed";
  const message = "HTTP " + response.status + " " + status + " (" + details + ")";
  if (!response.ok || !current) throw new Error(message);
  console.log(path, message);
}

let pending = ["/", "/index.html", "/projects.html", "/resume.html", bundle];
const waits = [0, 5000, 15000];
for (const wait of waits) {
  await delay(wait);
  const results = await Promise.allSettled(pending.map(check));
  pending = pending.filter((path, i) => {
    const result = results[i];
    if (result.status === "fulfilled") return false;
    const message = result.reason.cause?.code || result.reason.message;
    console.error((wait === waits.at(-1) ? "::error::" : "") + path + " — " + message);
    return true;
  });
  if (!pending.length) break;
}
if (pending.length) process.exitCode = 1;
