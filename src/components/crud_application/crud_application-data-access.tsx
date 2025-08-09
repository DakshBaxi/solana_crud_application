
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
// import { useMemo } from 'react'
// import { toast } from 'sonner'
// import { generateKeyPairSigner } from 'gill'
// import { useWalletUi } from '@wallet-ui/react'
// import { useWalletTransactionSignAndSend } from '../solana/use-wallet-transaction-sign-and-send'
// import { useClusterVersion } from '@/components/cluster/use-cluster-version'
// import { toastTx } from '@/components/toast-tx'
// import { useWalletUiSigner } from '@/components/solana/use-wallet-ui-signer'
// import { install as installEd25519 } from '@solana/webcrypto-ed25519-polyfill'
// import { getCrudApplicationProgramId,getCrudApplicationProgramAccounts } from 'anchor/src/3rd_crud_application-exports'
// import { PublicKey}  from '@solana/web3.js'


// // polyfill ed25519 for browsers (to allow `generateKeyPairSigner` to work)
// installEd25519()
// interface CreateEntryArgs {
//   title: string
//   message: string
//   owner: PublicKey
// }

// export function useCrudApplicationProgramId() {
//   const { cluster } = useWalletUi()
//   return useMemo(() => getCrudApplicationProgramId(cluster.id), [cluster])
// }

// export function useCrudApplicationProgram() {
//   const { client, cluster } = useWalletUi()
//   const programId = useCrudApplicationProgramId()
//   const query = useClusterVersion()
 
// const createEntry = useMutation<string,Error,CreateEntryArgs>({
//   mutationKey: ['crud-application-create-entry',`createEntry`,{cluster}],
//   mutationFn:async({title,message,owner})=>{
//     return program.methods  
//   }
// })

//   return useQuery({
//     retry: false,
//     queryKey: ['get-program-account', { cluster, clusterVersion: query.data }],
//     queryFn: () => client.rpc.getAccountInfo(programId).send(),
//   })



// }














