import React from 'react'
import { Box, Button, Flex, Text } from '@glide-finance/uikit'
import { utils } from 'ethers'
import { useTranslation } from 'contexts/Localization'
import { readPhantzClaims } from './readPhantzClaims'
import useWithdrawal from './useWithdrawal'

export default function PhantzClaims({ account }: { account: string }) {
  const { t } = useTranslation()
  const { data, failed, pending, submit } = useWithdrawal(account, readPhantzClaims)

  if (!failed && !data?.incomplete && !data?.balances.length) return null

  return (
    <Box mt="20px">
      {(failed || data?.incomplete) && <Text color="warning">{t('Some rewards could not be checked. Retrying…')}</Text>}
      {data?.balances.map(({ name, address, amount, contract }) => (
        <Flex key={address} alignItems="center" justifyContent="center" flexWrap="wrap" mb="12px">
          <Text mr="12px">
            {name} · {utils.formatEther(amount)} GLIDE
          </Text>
          <Button
            scale="sm"
            disabled={pending || failed}
            onClick={() => submit(`${t('Claim')} · ${name}`, (signer) => contract(signer).withdrawGlideReward())}
          >
            {t('Claim')}
          </Button>
        </Flex>
      ))}
    </Box>
  )
}
