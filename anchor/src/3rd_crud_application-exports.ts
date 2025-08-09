// Here we export some useful types and functions for interacting with the Anchor program.
import { Account, address, getBase58Decoder, SolanaClient } from 'gill'
import { SolanaClusterId } from '@wallet-ui/react'
import { getProgramAccountsDecoded } from './helpers/get-program-accounts-decoded'
import { CrudApplication, _CRUD_APPLICATION_DISCRIMINATOR, _CRUD_APPLICATION_PROGRAM_ADDRESS, getCrudApplicationDecoder } from './client/js'
import CrudApplicationIDL from '../target/idl/_crud_application.json'

export type CrudApplicationAccount = Account<CrudApplication, string>

// Re-export the generated IDL and type
export { CrudApplicationIDL }

// This is a helper function to get the program ID for the CrudApplication program depending on the cluster.
export function getCrudApplicationProgramId(cluster: SolanaClusterId) {
  switch (cluster) {
    case 'solana:devnet':
    case 'solana:testnet':
      // This is the program ID for the CrudApplication program on devnet and testnet.
      return address('6z68wfurCMYkZG51s1Et9BJEd9nJGUusjHXNt4dGbNNF')
    case 'solana:mainnet':
    default:
      return _CRUD_APPLICATION_PROGRAM_ADDRESS
  }
}

export * from './client/js'

export function getCrudApplicationProgramAccounts(rpc: SolanaClient['rpc']) {
  return getProgramAccountsDecoded(rpc, {
    decoder: getCrudApplicationDecoder(),
    filter: getBase58Decoder().decode(_CRUD_APPLICATION_DISCRIMINATOR),
    programAddress: _CRUD_APPLICATION_PROGRAM_ADDRESS,
  })
}
