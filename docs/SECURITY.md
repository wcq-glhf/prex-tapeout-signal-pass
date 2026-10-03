# Scope and trust boundaries

## Open companion, private product

This repository contains documentation, public deployment metadata, a fixed six-NAND circuit interpreter, an offline test suite and a read-only API client. It does not contain PREX's scanner, private factor formulas, thresholds, backtest framework, model prompts, order-routing engine, user data or server configuration.

Do not add `.env` files, bot credentials, authentication cookies, private keys, account exports, internal receipts containing user identities or screenshots of logged-in account details.

## What is verified

The chain can evaluate the fixed boolean circuit. The PREX service checks deployment identity and compares circuit output to local evaluation before permitting a contest notification. Off-chain market inputs and PREX's subscription enforcement still depend on PREX. Hashes and API receipts alone do not establish an immutable, independently timestamped execution history.

The standalone `verify:demo` script is a hosted-API consistency check. Its success must not be represented as independent chain verification or end-to-end paid-holder delivery acceptance.

## Wallets and costs

Ownership verification uses a short-lived signature, not a token approval, payment or transfer. Minting happens separately and explicitly in the official TapeOut app. Unit price, protocol fees and network gas must be reviewed before signing a mint transaction.

NAND access is based on the correct X Layer contract and token ID, not any token named NAND on any chain. Holding a taped-out Circuit NFT does not imply an unused NAND balance.

## Notifications

Contest subscriptions are separate from normal PREX subscribers, even though the bot is shared. Users opt in explicitly. Quota reservations and deduplication are persisted; an unknown send result is not automatically retried. The contest module does not place trades or implement automatic stop-loss/take-profit execution.

Contact `hello@prex.best` privately for a security issue. Do not publish credentials or personal user data in GitHub issues.
