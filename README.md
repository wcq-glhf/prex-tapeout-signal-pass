# PREX Signal Pass + Strategy Guard

**Try three real-market alerts first. Continue with PREX NAND on X Layer.**

[Open the product demo](https://test.prex.best/tapeout) · [中文说明](README.zh-CN.md) · [X Layer project](https://www.tapeout.net/#l2/xlayer/0xA7d2cc2e032366612a1aeae4707aC1aD10C7A4a9) · [Deployment manifest](deployment.json)

PREX helps everyday traders create, test and use trading strategies. This independent TapeOut entry adds a public, six-NAND decision circuit and a utility-based access pass to PREX's real-market research alerts. It is a working contest integration, not a proposal to move PREX's entire AI or strategy engine on-chain.

## The user experience

1. Open the demo. The project and circuit demonstration are public.
2. Sign in to PREX and bind Telegram in the contest page. No wallet is needed to start.
3. Explicitly enable a **three-alert lifetime trial**. Choose symbols, signal grade and daily frequency.
4. Receive only newly qualifying research alerts, labeled **STAGING**. If nothing qualifies, nothing is sent and no trial allowance is used.
5. After three alerts, optionally mint and hold at least one PREX NAND on **X Layer**, then verify wallet ownership to continue. Existing signal history remains available.

The total trial does not reset daily. Daily limits and deduplication continue to apply to NAND holders. A communication test is not a trading signal and does not use trial allowance. An uncertain Telegram send reserves its slot until resolved; it is not silently retried. `/stop_test` disables the contest reminders without changing a user's ordinary PREX subscription.

## What TapeOut does

```text
PREX market research (off-chain, private)
       │ signal quality / risk / liquidity booleans
       ▼
Six-NAND Circuit on X Layer
       │ ALLOW or BLOCK
       ▼
Eligible signal + verified ALLOW + explicit subscriber opt-in
       │ unused trial OR verified PREX NAND holding
       ▼
Contest-only Telegram research alert
```

The fixed public rule is:

```text
ALLOW = SIGNAL_OK && RISK_OK && LIQUIDITY_OK
```

The deployed circuit has **3 inputs, 1 output, 0 state signals and 6 NAND gates**. Four NAND gates implement the three-input AND; two provide a logically equivalent output buffer. [Circuit details and truth table](docs/CIRCUIT.md).

The scanner uses real market observations. Missing chain verification, a mismatched result or an ineligible candidate cannot authorize a contest signal. A BLOCK observation is not an entry recommendation. An empty feed is a valid result, not a reason to invent opportunities.

## Mainnet deployment and issuance

| Item | Value |
| --- | --- |
| Chain | X Layer mainnet, chain ID `196` |
| Processor | `0xA7d2cc2e032366612a1aeae4707aC1aD10C7A4a9` |
| Deployment wallet | `0x6c6884FBff754001CEcc415A72f9d724A83a9730` |
| Transistor contract | `0x589acfD146608B8Bc85C1c9a4304F0A2999a1705` |
| NAND token ID | `0` (ERC-1155) |
| Circuit ID / TapeID | `1` / `1.2.270` |
| Processor name / symbol | PREX Strategy Guard / PXGUARD |
| Disclosed transistor supply | 100,000 |
| Disclosed unit mint price | 0.00066 OKB, excluding protocol fee and network gas |
| Per-wallet cap | None |

Check the official mint page for current fees before purchasing. The demo displays a live quote; it does not initiate a purchase. NAND spent during tapeout is not an unspent token balance: holding the resulting Circuit NFT is different from holding the NAND access token.

The **website is a staging deployment; the Processor and Circuit are on X Layer mainnet**. This contest feature does not place trades or change PREX's production exchange integrations.

## Inspect or reproduce the public circuit

Use Node.js 22 or newer. No dependencies, credentials, wallet installation or local web server are needed.

```bash
git clone https://github.com/wcq-glhf/prex-tapeout-signal-pass.git
cd prex-tapeout-signal-pass
npm test
```

Tests run entirely offline. They cover all eight input combinations, the netlist hash, malformed inputs, wrong deployment identity and fail-closed client behavior.

Optionally query the deployed public demo:

```bash
npm run verify:demo
```

This sends one GET and eight POST view-evaluation requests to the PREX demo. It does not sign, mint, submit a transaction, bind Telegram, enable alerts or place an order. A chain/API failure exits with an error instead of reporting successful verification. [Reproduction guide](docs/REPRODUCE.md).

## Verification scope — important

- The contract evaluates the final boolean rule; PREX still supplies the three input values off-chain.
- Contract view calls are not one on-chain transaction per signal. Public receipts and snapshot hashes are application records, not an immutable on-chain signal history.
- `verify:demo` checks PREX-reported view-call results against the public netlist. It is **not** an independent RPC verifier or proof that private market inputs were calculated correctly.
- This repository is the **open-source submission companion**, not the complete PREX application. It reproduces the fixed circuit and its public demonstration interface, not the private scanner, factor formulas, model prompts or backtest/execution engines.
- A real Telegram communication test has been acknowledged by the operator. Final real-holder-to-qualified-alert end-to-end acceptance is **not claimed complete**. Offline or mocked tests are not substitutes for that check.

## Security and scope

There are no private keys, API tokens, deployment credentials, wallet authorization requests or exchange execution code in this repository. No automatic NAND buying, profit sharing, yield promise, auto-renewal or trading is included. [Trust boundaries](docs/SECURITY.md).

Only the files in this repository are covered by its MIT license. PREX's hosted backend and private trading IP are not licensed or distributed here. The TapeOut protocol contracts remain under their respective authors' licenses.

## Contact

- Website: https://prex.best
- X: https://x.com/No_tariff3
- Telegram: @WARD999999
- Email: hello@prex.best

Research alerts are not a guarantee of future returns. Trading involves risk. Participation and acceptance remain subject to the [official hackathon rules](https://ignix.bot/x_campaign).
