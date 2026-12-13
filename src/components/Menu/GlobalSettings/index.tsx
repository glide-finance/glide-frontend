import React from 'react'
import { Flex, IconButton, CogIcon, useModal } from '@glide-finance/uikit'
import { useTranslation } from 'contexts/Localization'
import SettingsModal from './SettingsModal'

const GlobalSettings = () => {
  const { t } = useTranslation()
  const [onPresentSettingsModal] = useModal(<SettingsModal />)

  return (
    <Flex>
      <IconButton aria-label={t('Settings')} onClick={onPresentSettingsModal} variant="text" scale="sm" mr="8px">
        <CogIcon height={22} width={22} color="textSubtle" />
      </IconButton>
    </Flex>
  )
}

export default GlobalSettings
