import { BigNumber } from 'ethers'
import contracts from 'config/constants/contracts'
import pools from 'config/constants/pools'
import { multicallv2 } from 'utils/multicall'
import { readPhantzClaims } from './readPhantzClaims'

jest.mock('utils/multicall', () => ({ multicallv2: jest.fn() }))
jest.mock('utils/contractHelpers', () => ({
  getPhantzPoolContract: () => ({ withdrawGlideReward: () => 'V1 claim' }),
  getPhantzV2PoolContract: () => ({ withdrawGlideReward: () => 'V2 claim' }),
}))

const read = multicallv2 as jest.Mock
const addresses = [contracts.phantzPool[20], contracts.phantzV2Pool[20]]

it('keeps ordinary pools with their original IDs and removes both Phantz pools', () => {
  const ids = pools.map(({ sousId }) => sousId)
  expect(ids).toEqual(expect.arrayContaining([0, 1, 2, 5]))
  expect(ids).not.toContain(3)
  expect(ids).not.toContain(4)
  expect(pools.some(({ contractAddress }) => addresses.includes(contractAddress[20]))).toBe(false)
})

it('looks up only existing Phantz credits for the connected wallet', async () => {
  read.mockResolvedValueOnce([[BigNumber.from(1)], [BigNumber.from(2)]])
  const { balances } = await readPhantzClaims('wallet')
  expect(read).toHaveBeenCalledWith(
    expect.anything(),
    addresses.map((address) => ({ address, name: 'glideRewards', params: ['wallet'] })),
    { requireSuccess: false },
  )
  expect(balances.map((row) => row.contract(null).withdrawGlideReward())).toEqual(['V1 claim', 'V2 claim'])
})

it('hides zero balances and preserves a claim when the other read fails', async () => {
  read.mockResolvedValueOnce([[BigNumber.from(0)], [BigNumber.from(0)]])
  expect(await readPhantzClaims('wallet')).toEqual({ incomplete: false, balances: [] })
  read.mockResolvedValueOnce([null, [BigNumber.from(1)]])
  const result = await readPhantzClaims('wallet')
  expect(result.incomplete).toBe(true)
  expect(result.balances.map((row) => row.name)).toEqual(['Phantz V2'])
})
