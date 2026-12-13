import { BigNumber, utils } from 'ethers'
import stakingAbi from 'config/abi/liquidStaking.json'
import { splitTickets, unstakeAmount } from './tickets'

const bn = BigNumber.from

it('exposes only withdrawal requests and claims as liquid staking transactions', () => {
  const methods = Object.values(new utils.Interface(stakingAbi).functions)
  expect(
    methods
      .filter((method) => !method.constant)
      .map((method) => method.format())
      .sort(),
  ).toEqual(['requestWithdraw(uint256)', 'withdraw(uint256)'])
})

describe('withdrawal tickets', () => {
  it.each([
    // request, epoch, onHold, queued, waiting, claimable
    [10, 106, false, 10, 0, 5],
    [10, 106, true, 10, 3, 2],
    [10, 105, true, 0, 13, 2],
    [10, 105, false, 0, 0, 15],
    [10, 104, true, 0, 0, 15],
    [0, 104, true, 0, 3, 2],
    [0, 104, false, 0, 0, 5],
  ])('splits request %i from epoch %i when onHold=%s', (request, epoch, hold, queued, waiting, claimable) => {
    const amounts = splitTickets([bn(request), bn(epoch)], [bn(2), bn(3)], bn(106), Boolean(hold))
    expect(amounts).toEqual({ queued: bn(queued), waiting: bn(waiting), claimable: bn(claimable) })
  })

  it('preserves one wei in both directions', () => {
    expect(splitTickets([bn(1), bn(105)], [bn(0), bn(0)], bn(106), false).claimable.eq(1)).toBe(true)
    expect(unstakeAmount('0.000000000000000001', bn(1)).eq(1)).toBe(true)
  })

  it('accepts the exact balance without rounding', () => {
    const balance = utils.parseEther('98765.432100000000000001')
    expect(unstakeAmount(utils.formatEther(balance), balance)).toEqual(balance)
  })

  it.each(['', '0', '-1', '1e2', '1.000000000000000001', '0.0000000000000000001'])('rejects %s', (input) => {
    expect(unstakeAmount(input, utils.parseEther('1'))).toBeUndefined()
  })
})
