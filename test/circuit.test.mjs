import test from 'node:test'
import assert from 'node:assert/strict'
import deployment from '../deployment.json' with { type: 'json' }
import { evaluateCircuit, encodeInputs, truthTable, NETLIST_SHA256 } from '../src/circuit.mjs'
import { inspectDemo, verifyManifest, verifyEvaluation } from '../scripts/verify-demo.mjs'

const deployed = {
  status: 'verified', processorAddress: deployment.processor,
  deploymentWallet: deployment.deploymentWallet,
  circuitId: '1', tapeId: '1.2.270',
  circuitInfo: { inputCount: 3, outputCount: 1, stateCount: 0, gateCount: 6 },
}
const manifest = () => ({
  success: true, deployment: structuredClone(deployed),
  manifest: {
    chain: { chainId: 196, factoryAddress: deployment.factory },
    circuit: { netlist: deployment.netlist, netlistSha256: deployment.netlistSha256 },
    issuance: { transistorAddress: deployment.transistor },
  },
})
const evaluation = row => ({
  success: true, deployment: structuredClone(deployed), inputs: row.inputs,
  inputHex: row.inputHex, localResult: row.allow, onchainResult: row.allow,
  outputHex: row.allow ? '0x01' : '0x00', matches: true,
})

for (const row of truthTable()) {
  test(`six-NAND truth table ${row.inputHex}`, () => {
    assert.equal(row.allow, row.inputs.signalOk && row.inputs.riskOk && row.inputs.liquidityOk)
    assert.equal(encodeInputs(row.inputs), row.inputHex)
  })
}
test('netlist matches the published SHA-256', () => {
  assert.equal(NETLIST_SHA256, deployment.netlistSha256)
})
test('reject malformed or ambiguous input without coercion', () => {
  for (const input of [null, [], {}, { signalOk: 'true', riskOk: true, liquidityOk: true },
    { signalOk: true, riskOk: true, liquidityOk: true, extra: true }]) {
    assert.throws(() => evaluateCircuit(input), TypeError)
    assert.throws(() => encodeInputs(input), TypeError)
  }
})
test('reject wrong chain, processor, circuit and unverified state', () => {
  verifyManifest(manifest())
  for (const mutate of [
    x => { x.manifest.chain.chainId = 56 },
    x => { x.deployment.status = 'pending' },
    x => { x.deployment.processorAddress = deployment.factory },
    x => { x.deployment.circuitId = '2' },
    x => { x.manifest.circuit.netlistSha256 = 'invalid' },
  ]) {
    const payload = manifest(); mutate(payload)
    assert.throws(() => verifyManifest(payload))
  }
})
test('reject local-only preview, mismatched inputs, or changed output', () => {
  const row = truthTable()[7]
  verifyEvaluation(evaluation(row), row)
  for (const mutate of [
    x => { x.onchainResult = null },
    x => { x.matches = false },
    x => { x.outputHex = '0x00' },
    x => { x.inputs = { ...x.inputs, riskOk: false } },
  ]) {
    const payload = evaluation(row); mutate(payload)
    assert.throws(() => verifyEvaluation(payload, row))
  }
})
test('mocked demonstration uses only nine bounded read-only requests', async () => {
  const calls = []
  const result = await inspectDemo(async (url, options) => {
    calls.push({ url, options })
    const payload = options.method === 'POST'
      ? evaluation(truthTable().find(row => JSON.stringify(row.inputs) === options.body))
      : manifest()
    return { ok: true, json: async () => payload }
  })
  assert.equal(calls.length, 9)
  assert.equal(result.results.length, 8)
  assert.equal(result.results.filter(row => row.result === 'ALLOW').length, 1)
  assert.ok(calls.every(call => call.url === deployment.manifestUrl))
  assert.ok(calls.every(call => !call.options.headers?.Authorization))
})
test('HTTP errors fail immediately without retrying', async () => {
  let calls = 0
  await assert.rejects(inspectDemo(async () => { calls++; return { ok: false, status: 503 } }), /503/)
  assert.equal(calls, 1)
})
