import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import styled from 'styled-components'
import { useTranslation } from 'contexts/Localization'

const Navigation = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
  padding: 4px 0 12px;

  div {
    display: flex;
    justify-content: center;
  }

  a {
    color: ${({ theme }) => theme.colors.textSubtle};
    font-weight: 600;
    font-size: clamp(13px, 3.8vw, 16px);
    padding: 10px clamp(8px, 2.6vw, 16px);
    border-radius: 20px;
  }

  a:hover,
  a.active {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.input};
  }
`

const SubNav = () => {
  const { pathname } = useLocation()
  const { t } = useTranslation()
  const liquidity = /^\/(liquidity|add|create|remove|find)(\/|$)/i.test(pathname)

  return (
    <Navigation>
      <div>
        <NavLink id="swap-nav-link" to="/swap">
          {t('Swap')}
        </NavLink>
        <NavLink id="pool-nav-link" to="/liquidity" isActive={() => liquidity}>
          {t('Liquidity')}
        </NavLink>
        <NavLink to="/farms">{t('Farms')}</NavLink>
        <NavLink to="/pools">{t('Pools')}</NavLink>
      </div>
      <div>
        <NavLink to="/bridge">{t('Bridge')}</NavLink>
        <NavLink to="/info">{t('Analytics')}</NavLink>
        <NavLink id="withdrawals-nav-link" to="/withdrawals">
          {t('stELA withdrawals')}
        </NavLink>
      </div>
    </Navigation>
  )
}

export default SubNav
