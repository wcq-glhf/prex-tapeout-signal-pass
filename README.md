# PREX Viewpoint Challenge · X Layer TapeOut

[Try the replay](https://prex.best/perspectives.html?view=opinions) · [中文说明](README.zh-CN.md) · [TapeOut deployment](https://www.tapeout.net/#l2/xlayer/0xA7d2cc2e032366612a1aeae4707aC1aD10C7A4a9)

PREX is an AI trading platform for global markets. **Viewpoint Challenge** lets users record a market call before the outcome is known, then review it against a named public source and a rule set before the deadline. This demo reuses PREX's deployed TapeOut circuit on X Layer to check the decision branches.

## Try the historical CPI replay

1. Open [PREX Perspectives](https://prex.best/perspectives.html?view=opinions) and select **Viewpoint Challenge**.
2. In the **2026 · 10 CPI** historical replay, select **Verify replay**. No account, wallet, NAND purchase or transaction is required for this walkthrough.
3. Check the source and the two returned circuit outputs. The question is whether October 2026 U.S. CPI-U rose **strictly more than 0.4% month over month, seasonally adjusted**. The [BLS release](https://www.bls.gov/news.release/archives/cpi_11102026.htm) reported **+0.4%**, so the result is **At or below**, not **Above**.

| Replay answer | Circuit #1 input | Returned output | Matches the published result |
| --- | --- | --- | --- |
| Above 0.4% | `0x03` | `0x00` | No |
| At or below 0.4% | `0x07` | `0x01` | Yes |

This is a historical example, not an open voting round, a scored prediction or a trade. The same result and branch outputs are available from the [public read-only replay endpoint](https://prex.best/api/perspectives/challenge?replay=1).

## What happens on X Layer?

PREX reads the published figure, compares it with the threshold and encodes whether each candidate answer matches. For this replay the first two bits are set; the third bit carries the comparison result. The deployed three-input, six-NAND circuit checks `bit0 AND bit1 AND bit2`; it returns one output bit. This is a read-only contract call, not a transaction. TapeOut does **not** fetch or authenticate the CPI figure, compare the raw numbers, validate votes or store user answers on-chain.

| Deployment | Value |
| --- | --- |
| Network | X Layer mainnet (chain ID `196`) |
| Processor | `0xA7d2cc2e032366612a1aeae4707aC1aD10C7A4a9` |
| Circuit ID / TapeID | `1` / `1.2.270` |

See the [deployment manifest](deployment.json) and [netlist, truth table and independent RPC inspection instructions](docs/CIRCUIT.md). `npm test` (Node.js 22+, no dependencies) checks the public circuit offline; the replay endpoint shows what the hosted demo reports, and is not itself an independent RPC verifier.

## Repository scope

This repository contains the public circuit, its tests and documentation. It does not publish PREX's market-data pipeline, model prompts, private strategy logic, backtest framework or trade execution engine.

The same circuit was originally deployed for Signal Pass. See the archived [Signal Pass README](https://github.com/wcq-glhf/prex-tapeout-signal-pass/blob/9d9d29b75fdbe449fff09010cd264ceb0b1367f7/README.md) for that separate Telegram/NAND demo. The existing `npm run verify:demo` command targets that older integration, not Viewpoint Challenge.
