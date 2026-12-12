# Claude 5.5: intelligence, cost and speed by effort level

**English** · [Türkçe](README.tr.md)

A small page that puts Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5 side by side at all five effort levels (low, medium, high, xhigh, max): how smart each one is, what it costs and how fast it answers. The goal is to answer "which model, at which effort, for which job" with numbers.

**Live page:** https://yyusufak.github.io/claude-effort-compare/?lang=en (hover the charts to see values; switch language at the top right)

Data: [Artificial Analysis](https://artificialanalysis.ai) Intelligence Index v5, free Data API, 7 December 2026.

## In short

- **Smartest:** Opus 5.5 Max, 59 points. $10.04 per task, and the answer takes ~5 minutes to start.
- **Most sensible top option:** Opus 5.5 XHigh. 58 points, $6.05 per task, the answer starts in ~1 minute.
- **Skip Sonnet 5.5 Max:** Opus 5.5 XHigh is both cheaper and smarter.
- **Haiku 5.5 is very cheap:** $0.41 per task even at Max. Its score tops out at 37.
- **Effort changes the wait, not the writing speed:** at Low the answer starts within seconds; at Max it takes 3–5 minutes.

## Which one when?

![Which one when](docs/img/en/ne-zaman.png)

## Charts

### Intelligence score

![Intelligence score](docs/img/en/zeka.png)

### Cost per task

![Cost per task](docs/img/en/maliyet.png)

### Speed: waiting for the answer to start

![Speed](docs/img/en/hiz.png)

### Intelligence vs cost map

Top left is best. The dashed line is the efficient frontier: nothing is cheaper than a filled dot and at least as smart.

![Intelligence vs cost map](docs/img/en/harita.png)

### Cost per point

![Cost per point](docs/img/en/oran.png)

### Sensible options

![Sensible options](docs/img/en/mantikli.png)

## What the numbers mean

| Measure | Meaning |
|---|---|
| Intelligence score | Artificial Analysis Intelligence Index: a combined score from tests covering reasoning, code, knowledge and agentic tasks. |
| Cost per task | What Artificial Analysis paid to run the tests, averaged per task. Input, output and reasoning tokens at list price. |
| First answer | Average time from sending the request until the first answer token arrives, thinking time included. |
| Tokens/s | Writing speed once the answer has started. |
| Effort | Set in the API with `output_config.effort`. Default: medium on Opus 5.5 and Haiku 5.5, high on Sonnet 5.5. |

**Limits:** these are the Artificial Analysis test tasks. Your own cost and time will differ, because prompt length, caching and discounts all change them. The ranking usually holds.

## Run it yourself

The page is a single static HTML file with nothing to install. Open `index.html` in a browser.

To refresh the data:

1. Get a free API key at [artificialanalysis.ai](https://artificialanalysis.ai) (100 requests a day).
2. Put a `.env` file in the repo root: `AA_API_KEY=your-key` (it is in `.gitignore` and never reaches GitHub).
3. Run:

```bash
node scripts/fetch-aa.mjs          # writes data/claude55.json and data/claude55.js
python scripts/screenshots.py      # re-renders the README images (needs pip install playwright)
```

**Automatic updates:** `.github/workflows/veri-guncelle.yml` fetches the data every Monday. If the numbers changed, it re-renders the images and commits them. Add a repository secret named `AA_API_KEY` for it to work (Settings → Secrets and variables → Actions).

## Files

```
index.html, style.css, app.js   the page (d3.js, Turkish/English)
data/claude55.json              the data (data/claude55.js is the same data for the page)
scripts/fetch-aa.mjs            fetches the data from the Artificial Analysis API
scripts/screenshots.py          renders the README images
docs/img/tr, docs/img/en        chart images
```

## Related work

- [Joeysoda/model-compass](https://github.com/Joeysoda/model-compass): compares models by intelligence and cost.
- [terryds/bestvaluemodel](https://github.com/terryds/bestvaluemodel): intelligence vs price across all models.
- [LLM Pareto frontier](https://paraplouis.github.io/llm-pareto-frontier/): efficient frontier chart across models.

This repo looks at a narrower question: what happens within one model family when the effort level changes?

## Source and license

- The data belongs to [Artificial Analysis](https://artificialanalysis.ai) and is used with attribution.
- This project is not affiliated with Anthropic or Artificial Analysis.
- The code is [MIT](LICENSE) licensed.
