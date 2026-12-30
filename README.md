# A video download server you don't host

Many bots and apps were made to fetch videos through a [cobalt](https://github.com/imputnet/cobalt) server that you run
yourself. This one is hosted: fill in its address and your key, and the app stays as it is. It takes the same requests,
YouTube included.

```sh
COBALT_API_URL=https://suprsonic.ai/v1/video/server
COBALT_API_KEY=omk_your_suprsonic_key
```

Your app may call the two settings something else. A [key](https://suprsonic.ai/app/api?utm_source=video-server&utm_medium=github)
comes with 25 free credits, enough for 8 videos, without a card.

**No place for a key?** Some apps only ask for an address. Put the key behind it, and make a separate key for that app, since
whoever reads its settings can read the key:

```sh
COBALT_API_URL=https://suprsonic.ai/v1/video/server?key=omk_your_suprsonic_key
```

## Try it

```sh
curl -X POST https://suprsonic.ai/v1/video/server \
  -H "Authorization: Api-Key $SUPRSONIC_API_KEY" \
  -H "Accept: application/json" -H "Content-Type: application/json" \
  -d '{"url": "https://www.youtube.com/watch?v=aqz-KE-bpKQ", "videoQuality": "1080"}'
```

```json
{"status": "tunnel", "url": "https://suprsonic.ai/v1/video/server/tunnel?id=...", "filename": "Big_Buck_Bunny.mp4"}
```

The answer comes within about 15 seconds. If the file is not ready by then, the link waits for it.

## Apps it was tried with

On 23 December 2026 we ran the request code of these public projects against it, and each got its file:

| App | Where the address goes |
|---|---|
| [Cobalt for Raycast](https://www.raycast.com/aelew/cobalt) | Settings: API Instance URL, API Instance Key |
| [watch-skill](https://github.com/oxbshw/watch-skill) | `WATCHSKILL_COBALT_API_URL`, key behind the address |
| [summarize](https://github.com/martinopiaggi/summarize) | the cobalt address, key behind it |
| [Downloader-Bot](https://github.com/Mak5er/Downloader-Bot) | `COBALT_API_URL`, `COBALT_API_KEY` |
| [Vidzilla](https://github.com/zerox9dev/Vidzilla) | `COBALT_API_URL`, `COBALT_API_KEY` |
| [file-from-link](https://github.com/file-from-link/file-from-link) | `COBALT_API_URL`, `COBALT_API_KEY` |

cobalt's own website cannot use it: its settings accept only keys written in its own form.

## What it takes

| You send | You get |
|---|---|
| `url` | a public page on YouTube, TikTok, Instagram, X, Facebook, Dailymotion, Loom, Streamable and 1,000+ other sites |
| `videoQuality` | up to `1080`; anything higher gives 1080p |
| `downloadMode` | `auto` (an MP4 with picture and sound) or `audio`; `mute` is refused |
| `audioFormat` | `mp3`, or M4A for every other value |
| other fields | read and left aside |

Photo posts, private videos and streams that are still live do not arrive. A video can be up to 12 hours and 2 GB.

## What it costs

3 credits a video whatever its length, 2 for its sound, nothing for a video that does not arrive or a link nobody opens. The
same file again within an hour is free. [$9 once buys 500 credits](https://suprsonic.ai/pricing?utm_source=video-server&utm_medium=github),
valid for 12 months: about $0.054 a video.

## Or run your own

cobalt is free and open source, and for sites besides YouTube a server of your own does the job. On 23 December 2026 we asked
each server for sixteen public videos, eight of them on YouTube:

| Server | YouTube | TikTok, Instagram, X, Facebook |
|---|---|---|
| cobalt 11.7.1 on a home connection | 2 of 8 | 8 of 8 |
| cobalt 11.7.1 on eight cloud machines | 8 of 64 | 59 of 64 |
| cobalt 11.8, the version volunteers maintain, same machines | 8 of 64 | 51 of 64 |
| this hosted server | 8 of 8 | 8 of 8 |

The eight YouTube videos in the cloud are one famous video, once on each machine.
[This workflow](https://github.com/founden-bot/suprsonic-video-server/actions/workflows/measure.yml) shows the runs. To see what
your own server brings home (needs only Node):

```sh
node tests/measure.mjs "my server" http://localhost:9000/
```

How to set one up with a key, and what its error codes mean:
[error.api.auth.jwt.missing](https://suprsonic.ai/articles/error-api-auth-jwt-missing?utm_source=video-server&utm_medium=github).

## Good to know

- If your app gets a 308 answer, its HTTP client does not follow redirects. End the address with a question mark:
  `https://suprsonic.ai/v1/video/server?`
- The link you get opens that one file and holds no key. It stops working when the file is deleted, a day after it was ready.
- Download only what you have the right to. The sites' own terms apply to you.
- Not affiliated with cobalt, its makers or the apps above. The server answers the requests cobalt's public API documentation
  describes, with code of our own. Made by [Suprsonic](https://suprsonic.ai/integrations/video-server?utm_source=video-server&utm_medium=github);
  questions to support@suprsonic.ai or the [issues](https://github.com/founden-bot/suprsonic-video-server/issues).

## Live Browser Tools, 17 Agent Skills & Workflow Templates (Suprsonic)

Test every capability interactively in the browser or drop straight into Claude Code, Cursor, n8n, Make.com, or keyless x402 / Stripe MPP:

- **All 28 Unified APIs & Free API Key (25 credits, no card):** [suprsonic.ai/apis](https://suprsonic.ai/apis) · [suprsonic.ai/get-api-key](https://suprsonic.ai/get-api-key)
- **Live Browser Tools (CSV/JSON export, $0 on failures):** [Deep Research](https://suprsonic.ai/deep-research) · [Structured JSON Extractor](https://suprsonic.ai/json-extractor) · [File Converter (17 formats)](https://suprsonic.ai/file-converter) · [People Enrichment](https://suprsonic.ai/people-enrichment) · [Company Enrichment](https://suprsonic.ai/company-enrichment) · [Google Maps Scraper](https://suprsonic.ai/google-maps-scraper) · [Invoice OCR](https://suprsonic.ai/invoice-parser) · [Background Remover](https://suprsonic.ai/background-remover) · [Text to Speech](https://suprsonic.ai/text-to-speech) · [AI Image Generator](https://suprsonic.ai/ai-image-generator) · [Sound Effects](https://suprsonic.ai/sound-effects-generator) · [Domain Checker](https://suprsonic.ai/domain-checker)
- **17 Ready-to-Use Agent Skills (Claude Code / Cursor / Codex):** [github.com/founden-bot/suprsonic-skills](https://github.com/founden-bot/suprsonic-skills)
- **12 Importable n8n Workflow Templates & Verified Node (`n8n-nodes-suprsonic`):** [github.com/founden-bot/n8n-suprsonic-workflows](https://github.com/founden-bot/n8n-suprsonic-workflows) · [suprsonic.ai/integrations/n8n](https://suprsonic.ai/integrations/n8n)
- **20+ Interactive Hugging Face Spaces:** [huggingface.co/suprsonic](https://huggingface.co/suprsonic)

## Direct S3 / R2 Delivery, 50 Clips for 3 Credits & Credit Packs

- **Direct S3 / Cloudflare R2 / GCS upload (`upload_url`):** Stream finished MP4, MP3, or M4A files straight into your bucket (`npm install youtube-to-s3 youtube-to-r2` or `pip install youtube-to-s3`).
- **Frame-accurate clipping (`start_seconds` / `end_seconds`):** Cut up to **50 clips from one video within 24 hours for 3 credits total** (`npm install video-clip-suprsonic`).
- **Hosted Video MCP (Claude, Codex, Cursor, ChatGPT):** `https://suprsonic.ai/v1/mcp/video` ([Setup](https://suprsonic.ai/mcp?utm_source=github&utm_medium=readme&utm_campaign=cobalt-alt-gh)).
- **Prepaid packs (valid 12 months, no subscription) & Pro plan (failed calls cost 0 credits):**
  - [Starter Pack ($9 once, 500 credits)](https://suprsonic.ai/get-api-key?buy_pack=starter_500&utm_source=github&utm_medium=readme&utm_campaign=cobalt-alt-gh)
  - [Builder Pack ($25 once, 2,000 credits)](https://suprsonic.ai/get-api-key?buy_pack=builder_2000&utm_source=github&utm_medium=readme&utm_campaign=cobalt-alt-gh)
  - [Pro Plan ($29/mo, 2,000 credits/mo, 7-day free trial)](https://suprsonic.ai/plans?plan=pro&utm_source=github&utm_medium=readme&utm_campaign=cobalt-alt-gh)
