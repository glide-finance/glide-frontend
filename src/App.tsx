import React, { lazy } from 'react'
import { Router, Redirect, Route, Switch } from 'react-router-dom'
import { ResetCSS } from '@glide-finance/uikit'
import BigNumber from 'bignumber.js'
import useEagerConnect from 'hooks/useEagerConnect'
import { usePollBlockNumber } from 'state/block/hooks'
import GlobalStyle from './style/Global'
import Menu from './components/Menu'
import SuspenseWithChunkError from './components/SuspenseWithChunkError'
import { ToastListener } from './contexts/ToastsContext'
import PageLoader from './components/Loader/PageLoader'
import history from './routerHistory'
import Swap from './views/Swap'
import {
  RedirectDuplicateTokenIds,
  RedirectOldAddLiquidityPathStructure,
  RedirectToAddLiquidity,
} from './views/AddLiquidity/redirects'
import RedirectOldRemoveLiquidityPathStructure from './views/RemoveLiquidity/redirects'
import { RedirectPathToSwapOnly, RedirectToSwap } from './views/Swap/redirects'

const Farms = lazy(() => import('./views/Farms'))
const Pools = lazy(() => import('./views/Pools'))
const Community = lazy(() => import('./views/Community'))
const Bridge = lazy(() => import('./views/Bridge'))
const Info = lazy(() => import('./views/Info'))
const AddLiquidity = lazy(() => import('./views/AddLiquidity'))
const Withdrawals = lazy(() => import('./views/Withdrawals'))
const Liquidity = lazy(() => import('./views/Pool'))
const PoolFinder = lazy(() => import('./views/PoolFinder'))
const RemoveLiquidity = lazy(() => import('./views/RemoveLiquidity'))

BigNumber.config({
  EXPONENTIAL_AT: 1000,
  DECIMAL_PLACES: 80,
})

const App: React.FC = () => {
  useEagerConnect()
  usePollBlockNumber()

  return (
    <Router history={history}>
      <ResetCSS />
      <GlobalStyle />
      <Menu>
        <SuspenseWithChunkError fallback={<PageLoader />}>
          <Switch>
            <Route exact path="/swap" component={Swap} />
            <Route exact path="/swap/:outputCurrency" component={RedirectToSwap} />
            <Route exact path={['/', '/send']} component={RedirectPathToSwapOnly} />

            <Route path="/farms" component={Farms} />
            <Route path="/pools" component={Pools} />
            <Route path="/community" component={Community} />
            <Route path="/bridge" component={Bridge} />
            <Route path="/info" component={Info} />
            <Redirect from="/staking" to="/pools" />
            <Redirect from="/sugar" to="/pools" />
            <Redirect from="/phantz" to="/pools" />

            <Route exact path="/withdrawals" component={Withdrawals} />
            <Redirect from="/stela" to="/withdrawals" />
            <Redirect from="/liquid-staking" to="/withdrawals" />

            <Route exact path="/create" component={RedirectToAddLiquidity} />
            <Route exact path="/add" component={AddLiquidity} />
            <Route
              exact
              path={['/add/:currencyIdA', '/create/:currencyIdA']}
              component={RedirectOldAddLiquidityPathStructure}
            />
            <Route
              exact
              path={['/add/:currencyIdA/:currencyIdB', '/create/:currencyIdA/:currencyIdB']}
              component={RedirectDuplicateTokenIds}
            />
            <Route exact path="/find" component={PoolFinder} />
            <Route exact path="/liquidity" component={Liquidity} />
            <Route exact path="/remove/:tokens" component={RedirectOldRemoveLiquidityPathStructure} />
            <Route exact path="/remove/:currencyIdA/:currencyIdB" component={RemoveLiquidity} />
            <Redirect from="/pool" to="/liquidity" />
            <Redirect to="/swap" />
          </Switch>
        </SuspenseWithChunkError>
      </Menu>
      <ToastListener />
    </Router>
  )
}

export default React.memo(App)
