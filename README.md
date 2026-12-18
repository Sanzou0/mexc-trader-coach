# MEXC AI Trader Coach — Proof of Discipline

An AI coach that stops bad trades. Every LOLOS/TAHAN decision becomes a
SHA-256 hash-chained receipt the trader cannot quietly edit after a bad week.

**Status (19 Dec 2026):** local demo + proof module working. HackerNoon story
in review for Decentralize AI Hackathon Round 2 (MEXC track, $5,000 MX).
Nosana inference and Arweave anchoring are planned, not yet claimed as done.

## Run
Open `index.html` in a browser. Live BTC/USDT price is read from MEXC public
API (read-only, no key, no trading). Test receipts: `node test-proof.mjs`.

## Proof of Discipline
`proof.js`: canonical JSON → SHA-256 → hash chain (each receipt links prev).
Tampering with decision/odds/reasons breaks verification. Verified by tests.

## Metrics (honest)
Simulation seed 42, n=200 scenarios: 148 TAHAN / 52 LOLOS,
avg odds 51.4. Simulation only — no real trades, no profit claim.
Real dogfooding metrics will replace this as they accumulate.

## Safety
No auto-trading, no funds held, no API trading keys, odds are heuristics
never 100%, not financial advice.
