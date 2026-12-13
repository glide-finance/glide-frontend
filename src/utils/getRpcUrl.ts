import { BRIDGE_NETWORKS } from 'config/constants/networks'
import sample from 'lodash/sample'

// Hosting settings can outlive a retired RPC. Use the same ESC nodes as wallet setup.
export const nodes =
  process.env.NODE_ENV === 'production' && process.env.REACT_APP_CHAIN_ID === '20'
    ? BRIDGE_NETWORKS[20].rpcUrls
    : [process.env.REACT_APP_NODE_1, process.env.REACT_APP_NODE_2]

const getNodeUrl = () => {
  return sample(nodes)
}

export default getNodeUrl
