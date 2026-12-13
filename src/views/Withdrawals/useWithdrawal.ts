import { useEffect, useState } from 'react'
import { useWeb3React } from '@web3-react/core'
import { ContractTransaction, Signer } from 'ethers'
import { useTranslation } from 'contexts/Localization'
import useRefresh from 'hooks/useRefresh'
import useToast from 'hooks/useToast'
import { useTransactionAdder } from 'state/transactions/hooks'

// The parent remounts the panel on wallet or network changes.
export default function useWithdrawal<T>(account: string, read: (wallet: string) => Promise<T>) {
  const { library, chainId } = useWeb3React()
  const { fastRefresh } = useRefresh()
  const [data, setData] = useState<T>()
  const [failed, setFailed] = useState(false)
  const [pending, setPending] = useState(false)
  const { t } = useTranslation()
  const { toastError } = useToast()
  const addTransaction = useTransactionAdder()

  useEffect(() => {
    if (pending) return undefined
    let active = true
    read(account).then(
      (result) => {
        if (active) {
          setData(result)
          setFailed(false)
        }
      },
      () => {
        if (active) setFailed(true)
      },
    )
    return () => {
      active = false
    }
  }, [account, read, fastRefresh, pending])

  const submit = async (summary: string, send: (signer: Signer) => Promise<ContractTransaction>) => {
    if (pending || failed || !data || chainId !== 20) return false
    setPending(true)
    try {
      const tx = await send(library.getSigner(account))
      addTransaction(tx, { summary })
      await tx.wait()
      setData(undefined)
      return true
    } catch (error) {
      if (error.code !== 4001 && error.code !== 'ACTION_REJECTED') {
        toastError(t('Withdrawal not confirmed'), t('Check your wallet and transaction history before trying again.'))
      }
      return false
    } finally {
      setPending(false)
    }
  }

  return { data, failed, pending, submit }
}
