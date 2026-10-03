# Reviewer walkthrough

## 1. Open the hosted product

Visit **https://test.prex.best/tapeout**. No local web server or port is required. Public project information and the circuit demonstration are accessible without joining a trading service.

Expand **Explore the signal circuit and X Layer verification**. Inspect the Processor, Circuit ID and verification status. Change the three boolean inputs: all true returns ALLOW; any false returns BLOCK. This demonstrates the fixed public circuit, not a fabricated market signal.

The site is on a staging domain. Its Processor and Circuit are deployed on **X Layer mainnet**.

## 2. Optional signal trial

Sign in using your own PREX account. Bind Telegram from the contest page and explicitly enable alerts. A wallet is not required for the three-alert trial. Select symbols, grade and daily limit if desired.

The communication test only proves bot connectivity. It neither consumes a trial signal nor enables reminders. Alerts begin with the next newly qualifying market candidate; joining does not replay old candidates. A quiet market or a BLOCK result may mean no alert during a review session. This behavior is intentional.

Do not send keys, tokens or private account information to a reviewer. No shared PREX account or trading API key is needed.

## 3. Optional continued access

After the trial, a user can choose to mint and hold one PREX NAND in the project's official X Layer app. Check the exact project, token contract, unit price, protocol fee and gas before confirming. This is optional and is not required to inspect the public circuit.

Return to PREX and sign the one-use ownership challenge. The backend checks the corresponding NAND balance on X Layer. A Circuit NFT is not the same asset as unused NAND. Transfers or unavailable chain reads can prevent further access; verified holdings are rechecked before delivery.

The project does not promise a permanent, unlimited or guaranteed-return subscription. Daily limits, signal eligibility and contest-service availability still apply.

## 4. Run the public companion

Node.js 22+ is required. No dependency installation is needed.

```bash
git clone https://github.com/wcq-glhf/prex-tapeout-signal-pass.git
cd prex-tapeout-signal-pass
npm test
```

These are offline unit tests. They use mocked HTTP payloads where relevant and do not call PREX, a wallet, Telegram or a chain.

Optional online check:

```bash
npm run verify:demo
```

Expected behavior: verify the manifest and test the eight boolean combinations. Only `0x07` returns ALLOW. Unavailable or inconsistent chain results produce a nonzero exit code. The tool never retries failed requests silently.

This online command reads PREX's deployed API; it does not independently authenticate the chain or reconstruct private research inputs. [Independent chain inspection details](CIRCUIT.md).

## Validation disclosure

The mainnet deployment has been verified by the hosted application, and a Telegram communication test has been acknowledged. The public companion's tests are offline. Final real-NAND-holder-to-qualified-signal delivery acceptance has not been completed or claimed in this submission package. No performance or profit record is implied.
