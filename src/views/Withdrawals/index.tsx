import React from 'react'
import { Button, CardBody } from '@glide-finance/uikit'
import { useWeb3React } from '@web3-react/core'
import { AppBody, GradientHeader } from 'components/App'
import ConnectWalletButton from 'components/ConnectWalletButton'
import { useTranslation } from 'contexts/Localization'
import { setupNetwork } from 'utils/wallet'
import GradientPage from '../GradientPage'
import LiquidStaking from '../LiquidStaking'

export default function Withdrawals() {
  const { t } = useTranslation()
  const { account, chainId, library } = useWeb3React()

  return (
    <GradientPage>
      <AppBody>
        <GradientHeader
          title={t('stELA withdrawals')}
          subtitle={t('New liquid staking deposits are closed in this app.')}
          noConfig
        />
        <CardBody>
          {!account ? (
            <ConnectWalletButton width="100%" />
          ) : chainId !== 20 ? (
            <Button width="100%" onClick={() => setupNetwork(20, library)}>
              {t('Switch to the Elastos network to begin')}
            </Button>
          ) : (
            <LiquidStaking key={account} account={account} />
          )}
        </CardBody>
      </AppBody>
    </GradientPage>
  )
}
