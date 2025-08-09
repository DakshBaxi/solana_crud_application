import { WalletButton } from '../solana/solana-provider'
import { CrudApplicationButtonInitialize, CrudApplicationList, CrudApplicationProgramExplorerLink, CrudApplicationProgramGuard } from './_crud_application-ui'
import { AppHero } from '../app-hero'
import { useWalletUi } from '@wallet-ui/react'

export default function CrudApplicationFeature() {
  const { account } = useWalletUi()

  return (
    <CrudApplicationProgramGuard>
      <AppHero
        title="CrudApplication"
        subtitle={
          account
            ? "Initialize a new _crud_application onchain by clicking the button. Use the program's methods (increment, decrement, set, and close) to change the state of the account."
            : 'Select a wallet to run the program.'
        }
      >
        <p className="mb-6">
          <CrudApplicationProgramExplorerLink />
        </p>
        {account ? (
          <CrudApplicationButtonInitialize />
        ) : (
          <div style={{ display: 'inline-block' }}>
            <WalletButton />
          </div>
        )}
      </AppHero>
      {account ? <CrudApplicationList /> : null}
    </CrudApplicationProgramGuard>
  )
}
