import React, { useState } from 'react'
import { Button, Flex, Input, Text } from '@glide-finance/uikit'
import { BigNumber, utils } from 'ethers'
import { useTranslation } from 'contexts/Localization'
import { getLiquidStakingContract } from 'utils/contractHelpers'
import { getLiquidStakingAddress, getStelaAddress } from 'utils/addressHelpers'
import liquidStaking from 'config/abi/liquidStaking.json'
import multicall from 'utils/multicall'
import useWithdrawal from '../Withdrawals/useWithdrawal'
import { splitTickets, unstakeAmount } from './tickets'

async function readStaking(account: string) {
  const address = getLiquidStakingAddress()
  const [requests, ready, [epoch], [onHold], [rate], [balance]] = await multicall(
    [...liquidStaking, 'function balanceOf(address) view returns (uint256)'],
    [
      { address, name: 'withdrawRequests', params: [account] },
      { address, name: 'withdrawReady', params: [account] },
      { address, name: 'currentEpoch' },
      { address, name: 'onHold' },
      { address, name: 'exchangeRate' },
      { address: getStelaAddress(), name: 'balanceOf', params: [account] },
    ],
  )
  return { ...splitTickets(requests, ready, epoch, onHold), rate, balance }
}

const Amount = ({ label, amount }: { label: string; amount: BigNumber }) => (
  <Flex justifyContent="space-between" flexWrap="wrap" mb="8px">
    <Text color="textSubtle" fontSize="14px">
      {label}
    </Text>
    <Text fontSize="14px">{utils.formatEther(amount)} ELA</Text>
  </Flex>
)

export default function LiquidStaking({ account }: { account: string }) {
  const { t } = useTranslation()
  const [input, setInput] = useState('')
  const { data, failed, pending, submit } = useWithdrawal(account, readStaking)
  if (failed) return <Text color="failure">{t('Could not load balances. Retrying…')}</Text>
  if (!data) return <Text>{t('Loading')}</Text>

  const { claimable, waiting, queued, balance, rate } = data
  const amount = unstakeAmount(input, balance)

  return (
    <>
      <Amount label={t('Ready to claim')} amount={claimable} />
      {waiting.gt(0) && <Amount label={t('Awaiting funding')} amount={waiting} />}
      {queued.gt(0) && <Amount label={t('Awaiting next epoch')} amount={queued} />}
      <Button
        width="100%"
        mb="24px"
        disabled={pending || claimable.isZero()}
        onClick={() => submit(t('Claim ELA'), (signer) => getLiquidStakingContract(signer).withdraw(claimable))}
      >
        {t('Claim ELA')}
      </Button>
      <Text mb="8px">{t('Unstake')} stELA</Text>
      <Flex alignItems="center">
        <Input
          aria-label={t('Unstake stELA')}
          inputMode="decimal"
          disabled={pending}
          value={input}
          placeholder="0.0"
          onChange={(event) => setInput(event.target.value.replace(',', '.'))}
        />
        <Button
          ml="8px"
          scale="sm"
          variant="secondary"
          disabled={pending || balance.isZero()}
          onClick={() => setInput(utils.formatEther(balance))}
        >
          {t('Max')}
        </Button>
      </Flex>
      <Text mt="8px" mb="8px" fontSize="14px" color="textSubtle">
        {t('Balance')}: {utils.formatEther(balance)} stELA
      </Text>
      {amount && <Amount label={t('Estimated withdrawal')} amount={amount.mul(rate).div(10000)} />}
      <Text fontSize="14px" color="textSubtle" mb="16px">
        {t(
          'Unstaking burns your stELA immediately. You can claim ELA only after the operator processes and funds the request. There is no guaranteed date.',
        )}
      </Text>
      <Button
        variant="secondary"
        width="100%"
        disabled={pending || !amount}
        onClick={async () => {
          const confirmed = await submit(t('Unstake stELA'), (signer) =>
            getLiquidStakingContract(signer).requestWithdraw(amount),
          )
          if (confirmed) setInput('')
        }}
      >
        {t('Unstake stELA')}
      </Button>
      {pending && (
        <Text mt="8px" role="status">
          {t('Waiting for confirmation')}
        </Text>
      )}
    </>
  )
}
