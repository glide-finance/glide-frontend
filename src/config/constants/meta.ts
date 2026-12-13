import { ContextApi } from 'contexts/Localization/types'
import { PageMeta } from './types'

export const DEFAULT_META: PageMeta = {
  title: 'Glide Finance',
  description: 'Swap tokens, provide liquidity and farm GLIDE on Elastos Smart Chain.',
  image: 'https://glidefinance.io/logo.png',
}

export const getCustomMeta = (path: string, t: ContextApi['t']): PageMeta => {
  const titles = {
    farms: t('Farms'),
    pools: t('Pools'),
    community: t('Community'),
    bridge: t('Bridge'),
    info: t('Analytics'),
    withdrawals: t('stELA withdrawals'),
    liquidity: t('Liquidity'),
    add: t('Add Liquidity'),
    create: t('Add Liquidity'),
    remove: t('Remove Liquidity'),
    find: t('Import Pool'),
    swap: t('Swap'),
  }
  const title = titles[path.split('/')[1]]
  return title ? { title: `${title} | Glide Finance` } : DEFAULT_META
}
