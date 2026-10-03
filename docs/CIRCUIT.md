# Public circuit

Only the final boolean combination is public here. The algorithms producing `SIGNAL_OK`, `RISK_OK` and `LIQUIDITY_OK` remain outside this repository.

## Exact deployed layout

Constant wires are `0=false`, `1=true`. Input wires are `2=SIGNAL_OK`, `3=RISK_OK`, `4=LIQUIDITY_OK`.

| Output wire | Operation |
| --- | --- |
| 5 | NAND(2, 3) |
| 6 | NAND(5, 5) |
| 7 | NAND(6, 4) |
| 8 | NAND(7, 7) |
| 9 | NAND(8, 8) |
| 10 | NAND(9, 9), final output |

Each gate uses seven bytes: NAND opcode `0`, then two unsigned 24-bit big-endian wire references. The two final NAND gates buffer the result without changing its value.

```text
0x000000020000030000000500000500000006000004000000070000070000000800000800000009000009
```

SHA-256 of the decoded netlist bytes:

```text
83ad3021f998abdaa7363e0ddb26c5e0b468e57959bcc23a5efb218c11c3168f
```

## Truth table

Inputs are packed least-significant-bit first: bit 0 = signal, bit 1 = risk, bit 2 = liquidity.

| Input byte | Signal | Risk | Liquidity | Output |
| --- | --- | --- | --- | --- |
| `0x00` | 0 | 0 | 0 | BLOCK |
| `0x01` | 1 | 0 | 0 | BLOCK |
| `0x02` | 0 | 1 | 0 | BLOCK |
| `0x03` | 1 | 1 | 0 | BLOCK |
| `0x04` | 0 | 0 | 1 | BLOCK |
| `0x05` | 1 | 0 | 1 | BLOCK |
| `0x06` | 0 | 1 | 1 | BLOCK |
| `0x07` | 1 | 1 | 1 | ALLOW |

## Optional independent chain inspection

The [deployment manifest](../deployment.json) supplies all public addresses. Using a trusted X Layer RPC or contract explorer, independently read:

```solidity
// Factory
function isCPU(address cpu) external view returns (bool);

// Processor
function circuitInfo(uint256 circuitId)
  external view returns (uint32 nIn, uint32 nOut, uint32 nState, uint32 gateCount);
function eval(uint256 circuitId, bytes input) external view returns (bytes output);

// Processor / Transistor identity and holding checks
function transistors() external view returns (address);
function circuits() external view returns (address);
function balanceOf(address account, uint256 id) external view returns (uint256);
```

Expected factory registration is true; `circuitInfo(1)` is `(3,1,0,6)`. For all eight input bytes, `eval(1,input)` must match the table. `transistors()` is called on the Processor and `circuits()` on the Transistor; their values should link the two contracts in the manifest. Ownership is separately proven by a short-lived wallet signature in the hosted product. No transaction is needed for these read-only contract calls.

Circuit shape and output comparisons check behavior, not the truth of the off-chain market inputs. The public JavaScript verifier queries the PREX API, not an independent RPC; do not conflate those trust models.
