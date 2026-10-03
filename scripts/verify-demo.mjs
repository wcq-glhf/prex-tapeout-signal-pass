import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import deployment from '../deployment.json' with { type: 'json' }
import { NETLIST, NETLIST_SHA256, truthTable } from '../src/circuit.mjs'

function sameAddress(actual, expected) {
  assert.equal(typeof actual, 'string')
  assert.equal(actual.toLowerCase(), expected.toLowerCase())
}

function verifyDeployment(actual) {
  assert.equal(actual?.status, 'verified', 'Deployment is not verified')
  sameAddress(actual.processorAddress, deployment.processor)
  sameAddress(actual.deploymentWallet, deployment.deploymentWallet)
  assert.equal(actual.circuitId, deployment.circuitId)
  assert.equal(actual.tapeId, deployment.tapeId)
  assert.deepEqual(actual.circuitInfo, {
    inputCount: 3, outputCount: 1, stateCount: 0, gateCount: 6,
  })
}

export function verifyManifest(payload) {
  assert.equal(payload?.success, true)
  assert.equal(payload.manifest?.chain?.chainId, deployment.chainId)
  sameAddress(payload.manifest.chain.factoryAddress, deployment.factory)
  assert.equal(payload.manifest.circuit.netlist, NETLIST)
  assert.equal(payload.manifest.circuit.netlistSha256, NETLIST_SHA256)
  sameAddress(payload.manifest.issuance.transistorAddress, deployment.transistor)
  verifyDeployment(payload.deployment)
}

export function verifyEvaluation(payload, row) {
  assert.equal(payload?.success, true)
  verifyDeployment(payload.deployment)
  assert.deepEqual(payload.inputs, row.inputs)
  assert.equal(payload.inputHex, row.inputHex)
  assert.equal(payload.localResult, row.allow)
  assert.equal(payload.onchainResult, row.allow, 'Missing or inconsistent chain result')
  assert.equal(payload.outputHex, row.allow ? '0x01' : '0x00')
  assert.equal(payload.matches, true, 'Local and chain results do not match')
}

export async function inspectDemo(fetcher = globalThis.fetch) {
  // Fixed public endpoint; no API keys, sessions, signing or Telegram requests.
  // POST below evaluates a view function only. It does not broadcast a transaction.
  const request = async (options = {}) => {
    const response = await fetcher(deployment.manifestUrl, {
      ...options, redirect: 'error', signal: AbortSignal.timeout(20_000),
    })
    if (!response.ok) throw new Error(`Public demo returned HTTP ${response.status}`)
    return response.json()
  }
  verifyManifest(await request())
  const results = []
  for (const row of truthTable()) {
    const response = await request({
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(row.inputs),
    })
    verifyEvaluation(response, row)
    results.push({ input: row.inputHex, result: row.allow ? 'ALLOW' : 'BLOCK' })
  }
  return {
    verification: 'hosted-api-consistency-check', chainId: deployment.chainId,
    processor: deployment.processor, circuitId: deployment.circuitId, results,
    note: 'This checks PREX-reported view-call results, not an independent RPC proof or immutable signal history.',
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  inspectDemo().then(result => console.log(JSON.stringify(result, null, 2)))
    .catch(error => {
      console.error(`Demo verification failed: ${error.message}`)
      process.exitCode = 1
    })
}
