import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { Button, Flex } from '@glide-finance/uikit'
import { EN, ZHCN } from 'config/localization/languages'
import { useTranslation } from 'contexts/Localization'
import SubNav from './SubNav'
import UserMenu from './UserMenu'

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px clamp(12px, 4vw, 56px);

  @media (max-width: 360px) {
    button {
      padding: 0 10px;
      font-size: 14px;
    }
  }
`

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 24px;
  color: ${({ theme }) => theme.colors.text};

  @media (max-width: 420px) {
    span {
      display: none;
    }
  }
`

// The UI kit's sidebar includes a fixed social footer, even with an empty links array.
const Menu: React.FC = ({ children }) => {
  const { currentLanguage, setLanguage } = useTranslation()
  const alternate = currentLanguage.code === EN.code ? ZHCN : EN

  return (
    <>
      <Header>
        <Brand to="/swap" aria-label="Glide Finance">
          <img src="/logo_128x128.png" alt="" width="40" height="40" />
          <span>Glide</span>
        </Brand>
        <Flex alignItems="center">
          <Button variant="text" scale="sm" onClick={() => setLanguage(alternate)}>
            {alternate.language}
          </Button>
          <UserMenu />
        </Flex>
      </Header>
      <SubNav />
      <main>{children}</main>
    </>
  )
}

export default Menu
