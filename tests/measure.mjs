// What a video download server brings home: sixteen public videos, asked for the way a bot or app asks, and the first
// 200 KB of each file. It works with any server that answers the requests of cobalt's API (version 10 or 11).
//
//   node tests/measure.mjs "my server" http://localhost:9000/ [key]
//
// The videos are asked one after another, except where a key is given (a paid server is asked for all of a site at once).

import { appendFileSync } from "node:fs";

const VIDEOS = {
  YouTube: ["jNQXAC9IVRw", "aqz-KE-bpKQ", "dQw4w9WgXcQ", "k5Z7sFwFF7Q", "UF8uR6Z6KLc", "arj7oStGLkU", "YE7VzlLtp-4", "LXb3EKWsInQ"]
    .map((id) => `https://www.youtube.com/watch?v=${id}`),
  "TikTok, Instagram, X, Facebook": [
    "https://www.tiktok.com/@scout2015/video/6718335390845095173",
    "https://www.tiktok.com/@tiktok/video/7106594312292453675",
    "https://www.instagram.com/reel/Chunk8-jurw/",
    "https://x.com/SpaceX/status/1845442658397049011",
    "https://x.com/ycombinator/status/2079963730457329886",
    "https://x.com/googledeepmind/status/2049867061279457761",
    "https://www.facebook.com/facebook/videos/10153231379946729/",
    "https://www.facebook.com/reel/973924425211136",
  ],
};
const ENOUGH = 200_000;

const [name, address, key = process.env.VIDEO_SERVER_KEY || ""] = process.argv.slice(2);
if (!name || !address) {
  console.error('usage: node tests/measure.mjs "<name>" <address> [key]');
  process.exit(2);
}

async function begins(link, options) {
  const file = await fetch(link, options);
  if (!file.ok) throw new Error(`the file answered ${file.status}`);
  let size = 0;
  for await (const chunk of file.body) {
    size += chunk.length;
    if (size >= ENOUGH) return;
  }
  throw new Error(size ? `the file stopped after ${size} bytes` : "an empty file");
}

async function one(url) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(new Error("no file in three minutes")), key ? 180_000 : 60_000);
  try {
    const answer = await fetch(address, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json", ...(key && { Authorization: `Api-Key ${key}` }) },
      body: JSON.stringify({ url, videoQuality: "720" }),
      signal: stop.signal,
    }).then((response) => response.json());
    const link = answer.url || answer.picker?.find((item) => item.type === "video")?.url;
    if (!link) throw new Error(answer.error?.code || `answered ${answer.status}`);
    await begins(link, { signal: stop.signal });
    return "arrived";
  } catch (error) {
    return String(stop.signal.aborted ? "no file in time" : error.cause?.code || error.message).slice(0, 120);
  } finally {
    clearTimeout(timer);
    stop.abort();
  }
}

const cells = [];
for (const [site, urls] of Object.entries(VIDEOS)) {
  const said = [];
  if (key) said.push(...(await Promise.all(urls.map(one))));
  else for (const url of urls) said.push(await one(url));
  const arrived = said.filter((word) => word === "arrived").length;
  cells.push(`${arrived} of ${urls.length}`);
  console.log(`${name} | ${site} | ${arrived} of ${urls.length}`, JSON.stringify(Object.fromEntries(urls.map((url, i) => [url.replace(/^https:\/\/(www\.)?/, ""), said[i]]))));
}
if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `| Server | ${Object.keys(VIDEOS).join(" | ")} |\n|---|---|---|\n| ${name} | ${cells.join(" | ")} |\n\n`);
}
process.exit(0);
