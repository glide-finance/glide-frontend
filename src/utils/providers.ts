import { ethers } from 'ethers'
import getRpcUrl, { nodes } from 'utils/getRpcUrl'

const primaryUrl = getRpcUrl()
const secondaryUrl = nodes.find((url) => url && url !== primaryUrl)
const secondary = secondaryUrl && new ethers.providers.StaticJsonRpcProvider(secondaryUrl)
const readMethods = new Set(['eth_call', 'eth_blockNumber', 'eth_getBalance', 'eth_chainId', 'net_version'])

// Retry transport failures before ethers wraps them as contract reverts.
// Never repeat wallet operations or a response that contains an RPC error.
class PublicRpcProvider extends ethers.providers.StaticJsonRpcProvider {
  async send(method: string, params: unknown[]) {
    try {
      return await super.send(method, params)
    } catch (error) {
      const unavailable =
        error.code === ethers.errors.TIMEOUT || (error.code === ethers.errors.SERVER_ERROR && !error.body)
      if (!unavailable || !secondary || !readMethods.has(method)) throw error
      const network = await secondary.getNetwork()
      if (network.chainId !== Number(process.env.REACT_APP_CHAIN_ID)) throw error
      return secondary.send(method, params)
    }
  }
}

export const simpleRpcProvider = new PublicRpcProvider(primaryUrl)

export default null
