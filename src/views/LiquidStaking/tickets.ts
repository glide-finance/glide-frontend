import { BigNumber, utils } from 'ethers'

// Match LiquidStaking._withdrawRequestToReadyTransfer and withdraw. Amounts are ELA wei.
export function splitTickets(
  [requested, requestedEpoch]: BigNumber[],
  [ready, held]: BigNumber[],
  epoch: BigNumber,
  onHold: boolean,
) {
  const matured = requested.gt(0) && requestedEpoch.lt(epoch)
  const releaseHeld = !onHold || (matured && requestedEpoch.add(1).lt(epoch))
  const processed = held.add(matured ? requested : 0)
  const zero = BigNumber.from(0)
  return {
    queued: matured ? zero : requested,
    waiting: releaseHeld ? zero : processed,
    claimable: releaseHeld ? ready.add(processed) : ready,
  }
}

export function unstakeAmount(input: string, balance: BigNumber) {
  try {
    const amount = utils.parseEther(input)
    return amount.gt(0) && amount.lte(balance) ? amount : undefined
  } catch {
    return undefined
  }
}
