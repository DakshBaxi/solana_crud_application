import { ellipsify } from '@wallet-ui/react'
import {
  useCrudApplicationAccountsQuery,
  useCrudApplicationCloseMutation,
  useCrudApplicationDecrementMutation,
  useCrudApplicationIncrementMutation,
  useCrudApplicationInitializeMutation,
  useCrudApplicationProgram,
  useCrudApplicationProgramId,
  useCrudApplicationSetMutation,
} from './_crud_application-data-access'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ExplorerLink } from '../cluster/cluster-ui'
import { CrudApplicationAccount } from '@project/anchor'
import { ReactNode } from 'react'

export function CrudApplicationProgramExplorerLink() {
  const programId = useCrudApplicationProgramId()

  return <ExplorerLink address={programId.toString()} label={ellipsify(programId.toString())} />
}

export function CrudApplicationList() {
  const _crud_applicationAccountsQuery = useCrudApplicationAccountsQuery()

  if (_crud_applicationAccountsQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!_crud_applicationAccountsQuery.data?.length) {
    return (
      <div className="text-center">
        <h2 className={'text-2xl'}>No accounts</h2>
        No accounts found. Initialize one to get started.
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {_crud_applicationAccountsQuery.data?.map((_crud_application) => (
        <CrudApplicationCard key={_crud_application.address} _crud_application={_crud_application} />
      ))}
    </div>
  )
}

export function CrudApplicationProgramGuard({ children }: { children: ReactNode }) {
  const programAccountQuery = useCrudApplicationProgram()

  if (programAccountQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!programAccountQuery.data?.value) {
    return (
      <div className="alert alert-info flex justify-center">
        <span>Program account not found. Make sure you have deployed the program and are on the correct cluster.</span>
      </div>
    )
  }

  return children
}

function CrudApplicationCard({ _crud_application }: { _crud_application: CrudApplicationAccount }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>CrudApplication: {_crud_application.data.count}</CardTitle>
        <CardDescription>
          Account: <ExplorerLink address={_crud_application.address} label={ellipsify(_crud_application.address)} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 justify-evenly">
          <CrudApplicationButtonIncrement _crud_application={_crud_application} />
          <CrudApplicationButtonSet _crud_application={_crud_application} />
          <CrudApplicationButtonDecrement _crud_application={_crud_application} />
          <CrudApplicationButtonClose _crud_application={_crud_application} />
        </div>
      </CardContent>
    </Card>
  )
}

export function CrudApplicationButtonInitialize() {
  const mutationInitialize = useCrudApplicationInitializeMutation()

  return (
    <Button onClick={() => mutationInitialize.mutateAsync()} disabled={mutationInitialize.isPending}>
      Initialize CrudApplication {mutationInitialize.isPending && '...'}
    </Button>
  )
}

export function CrudApplicationButtonIncrement({ _crud_application }: { _crud_application: CrudApplicationAccount }) {
  const incrementMutation = useCrudApplicationIncrementMutation({ _crud_application })

  return (
    <Button variant="outline" onClick={() => incrementMutation.mutateAsync()} disabled={incrementMutation.isPending}>
      Increment
    </Button>
  )
}

export function CrudApplicationButtonSet({ _crud_application }: { _crud_application: CrudApplicationAccount }) {
  const setMutation = useCrudApplicationSetMutation({ _crud_application })

  return (
    <Button
      variant="outline"
      onClick={() => {
        const value = window.prompt('Set value to:', _crud_application.data.count.toString() ?? '0')
        if (!value || parseInt(value) === _crud_application.data.count || isNaN(parseInt(value))) {
          return
        }
        return setMutation.mutateAsync(parseInt(value))
      }}
      disabled={setMutation.isPending}
    >
      Set
    </Button>
  )
}

export function CrudApplicationButtonDecrement({ _crud_application }: { _crud_application: CrudApplicationAccount }) {
  const decrementMutation = useCrudApplicationDecrementMutation({ _crud_application })

  return (
    <Button variant="outline" onClick={() => decrementMutation.mutateAsync()} disabled={decrementMutation.isPending}>
      Decrement
    </Button>
  )
}

export function CrudApplicationButtonClose({ _crud_application }: { _crud_application: CrudApplicationAccount }) {
  const closeMutation = useCrudApplicationCloseMutation({ _crud_application })

  return (
    <Button
      variant="destructive"
      onClick={() => {
        if (!window.confirm('Are you sure you want to close this account?')) {
          return
        }
        return closeMutation.mutateAsync()
      }}
      disabled={closeMutation.isPending}
    >
      Close
    </Button>
  )
}
