import React from 'react'
import { ChainId, Token } from '@glide-finance/sdk'
import { Box, Card, CardBody, GradientHeading, Text } from '@glide-finance/uikit'
import styled from 'styled-components'
import Page from 'components/Layout/Page'
import farms from 'config/constants/farms'
import tokens from 'config/constants/tokens'
import { Token as FarmToken } from 'config/constants/types'
import { useTranslation } from 'contexts/Localization'
import useActiveWeb3React from 'hooks/useActiveWeb3React'
import { PairState, usePairs } from 'hooks/usePairs'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: 16px;
`

const toToken = ({ address, decimals, symbol }: FarmToken) => {
  const id = address[ChainId.MAINNET].toLowerCase()
  // Both versions report ELK. Match the original token's label on Farms.
  const label = id === tokens.oelk.address[ChainId.MAINNET].toLowerCase() ? 'oELK' : symbol
  return new Token(ChainId.MAINNET, id, decimals, label)
}

const pairs = farms
  .filter(({ pid }) => pid !== 0)
  .map(({ token, quoteToken }): [Token, Token] => [toToken(token), toToken(quoteToken)])

function Balances() {
  const { t } = useTranslation()
  const results = usePairs(pairs)
  return (
    <Grid>
      {pairs.map(([a, b], i) => {
        const [status, pair] = results[i]
        return (
          <Card key={`${a.address}-${b.address}`}>
            <CardBody>
              <Text bold color="primary" mb="12px">
                {a.symbol} / {b.symbol}
              </Text>
              {pair ? (
                [a, b].map((token) => (
                  <Text key={token.address}>
                    {pair.reserveOf(token).toSignificant(7)} {token.symbol}
                  </Text>
                ))
              ) : (
                <Text>{status === PairState.LOADING ? t('Loading') : t('Unavailable')}</Text>
              )}
            </CardBody>
          </Card>
        )
      })}
    </Grid>
  )
}

export default function PoolReserves() {
  const { t } = useTranslation()
  const { chainId } = useActiveWeb3React()
  return (
    <Page>
      <Box py="24px">
        <GradientHeading as="h1" scale="xl" color="glide" mb="8px">
          {t('Pool reserves')}
        </GradientHeading>
        <Text color="textSubtle">
          {t(
            'Historical charts and trading volume are unavailable. These balances come directly from Elastos Smart Chain.',
          )}
        </Text>
      </Box>
      {chainId === ChainId.MAINNET ? <Balances /> : <Text>{t('Switch to the Elastos network to begin')}</Text>}
    </Page>
  )
}
