import { BigNumber } from 'ethers'
import { getPhantzPoolAddress, getPhantzV2PoolAddress } from 'utils/addressHelpers'
import { getPhantzPoolContract, getPhantzV2PoolContract } from 'utils/contractHelpers'
import { multicallv2 } from 'utils/multicall'

// Credits were assigned by the distributor. Claiming them requires no NFT check.
const pools = [
  { name: 'Phantz V1', address: getPhantzPoolAddress(), contract: getPhantzPoolContract },
  { name: 'Phantz V2', address: getPhantzV2PoolAddress(), contract: getPhantzV2PoolContract },
]

export async function readPhantzClaims(account: string) {
  const results = await multicallv2<BigNumber[][]>(
    ['function glideRewards(address) view returns (uint256)'],
    pools.map(({ address }) => ({ address, name: 'glideRewards', params: [account] })),
    { requireSuccess: false },
  )
  return {
    incomplete: results.some((result) => !result),
    balances: pools
      .map((pool, index) => ({ ...pool, amount: results[index]?.[0] }))
      .filter(({ amount }) => amount?.gt(0)),
  }
}
