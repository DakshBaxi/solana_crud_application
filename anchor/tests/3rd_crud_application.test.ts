import {
  Blockhash,
  createSolanaClient,
  createTransaction,
  generateKeyPairSigner,
  Instruction,
  isSolanaError,
  KeyPairSigner,
  signTransactionMessageWithSigners,
} from 'gill'
import {
  fetchCrudApplication,
  getCloseInstruction,
  getDecrementInstruction,
  getIncrementInstruction,
  getInitializeInstruction,
  getSetInstruction,
} from '../src'
// @ts-ignore error TS2307 suggest setting `moduleResolution` but this is already configured
import { loadKeypairSignerFromFile } from 'gill/node'

const { rpc, sendAndConfirmTransaction } = createSolanaClient({ urlOrMoniker: process.env.ANCHOR_PROVIDER_URL! })

describe('_crud_application', () => {
  let payer: KeyPairSigner
  let _crud_application: KeyPairSigner

  beforeAll(async () => {
    _crud_application = await generateKeyPairSigner()
    payer = await loadKeypairSignerFromFile(process.env.ANCHOR_WALLET!)
  })

  it('Initialize CrudApplication', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getInitializeInstruction({ payer: payer, _crud_application: _crud_application })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSER
    const currentCrudApplication = await fetchCrudApplication(rpc, _crud_application.address)
    expect(currentCrudApplication.data.count).toEqual(0)
  })

  it('Increment CrudApplication', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getIncrementInstruction({
      _crud_application: _crud_application.address,
    })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchCrudApplication(rpc, _crud_application.address)
    expect(currentCount.data.count).toEqual(1)
  })

  it('Increment CrudApplication Again', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getIncrementInstruction({ _crud_application: _crud_application.address })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchCrudApplication(rpc, _crud_application.address)
    expect(currentCount.data.count).toEqual(2)
  })

  it('Decrement CrudApplication', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getDecrementInstruction({
      _crud_application: _crud_application.address,
    })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchCrudApplication(rpc, _crud_application.address)
    expect(currentCount.data.count).toEqual(1)
  })

  it('Set _crud_application value', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getSetInstruction({ _crud_application: _crud_application.address, value: 42 })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchCrudApplication(rpc, _crud_application.address)
    expect(currentCount.data.count).toEqual(42)
  })

  it('Set close the _crud_application account', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getCloseInstruction({
      payer: payer,
      _crud_application: _crud_application.address,
    })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    try {
      await fetchCrudApplication(rpc, _crud_application.address)
    } catch (e) {
      if (!isSolanaError(e)) {
        throw new Error(`Unexpected error: ${e}`)
      }
      expect(e.message).toEqual(`Account not found at address: ${_crud_application.address}`)
    }
  })
})

// Helper function to keep the tests DRY
let latestBlockhash: Awaited<ReturnType<typeof getLatestBlockhash>> | undefined
async function getLatestBlockhash(): Promise<Readonly<{ blockhash: Blockhash; lastValidBlockHeight: bigint }>> {
  if (latestBlockhash) {
    return latestBlockhash
  }
  return await rpc
    .getLatestBlockhash()
    .send()
    .then(({ value }) => value)
}
async function sendAndConfirm({ ix, payer }: { ix: Instruction; payer: KeyPairSigner }) {
  const tx = createTransaction({
    feePayer: payer,
    instructions: [ix],
    version: 'legacy',
    latestBlockhash: await getLatestBlockhash(),
  })
  const signedTransaction = await signTransactionMessageWithSigners(tx)
  return await sendAndConfirmTransaction(signedTransaction)
}
