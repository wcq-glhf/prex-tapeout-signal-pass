import { createHash } from 'node:crypto'
import deployment from '../deployment.json' with { type: 'json' }

// This is only the public, fixed permission circuit. It does not generate
// trading signals or disclose how PREX calculates any of its three inputs.
export const NETLIST = deployment.netlist
export const NETLIST_SHA256 = createHash('sha256')
  .update(Buffer.from(NETLIST.slice(2), 'hex')).digest('hex')

export function validateInputs(inputs) {
  const keys = ['signalOk', 'riskOk', 'liquidityOk']
  if (!inputs || typeof inputs !== 'object' || Array.isArray(inputs)
    || Object.keys(inputs).length !== keys.length
    || keys.some(key => typeof inputs[key] !== 'boolean')) {
    throw new TypeError('Expected exactly three booleans: signalOk, riskOk, liquidityOk')
  }
  return inputs
}

export function encodeInputs(inputs) {
  validateInputs(inputs)
  const mask = Number(inputs.signalOk) | (Number(inputs.riskOk) << 1)
    | (Number(inputs.liquidityOk) << 2)
  return `0x${mask.toString(16).padStart(2, '0')}`
}

export function evaluateCircuit(inputs) {
  validateInputs(inputs)
  const bytes = Buffer.from(NETLIST.slice(2), 'hex')
  if (bytes.length !== 42) throw new Error('Unexpected six-gate netlist')
  const wires = [false, true, inputs.signalOk, inputs.riskOk, inputs.liquidityOk]
  for (let offset = 0; offset < bytes.length; offset += 7) {
    const opcode = bytes[offset]
    const left = bytes.readUIntBE(offset + 1, 3)
    const right = bytes.readUIntBE(offset + 4, 3)
    if (opcode !== 0 || left >= wires.length || right >= wires.length) {
      throw new Error('Unsupported gate or forward reference')
    }
    wires.push(!(wires[left] && wires[right]))
  }
  return wires.at(-1)
}

export function truthTable() {
  return Array.from({ length: 8 }, (_, mask) => {
    const inputs = {
      signalOk: Boolean(mask & 1),
      riskOk: Boolean(mask & 2),
      liquidityOk: Boolean(mask & 4),
    }
    return { inputs, inputHex: encodeInputs(inputs), allow: evaluateCircuit(inputs) }
  })
}
