import { simpleRpcProvider } from './providers'

const mockSend = jest.fn()
const mockNetwork = jest.fn()

jest.mock('utils/getRpcUrl', () => ({
  __esModule: true,
  default: () => 'primary',
  nodes: ['primary', 'secondary'],
}))
jest.mock('ethers', () => ({
  ethers: {
    errors: { TIMEOUT: 'TIMEOUT', SERVER_ERROR: 'SERVER_ERROR' },
    providers: {
      StaticJsonRpcProvider: class {
        private url: string

        constructor(url: string) {
          this.url = url
        }

        send(method: string, params: unknown[]) {
          return mockSend(this.url, method, params)
        }

        getNetwork() {
          return mockNetwork(this.url)
        }
      },
    },
  },
}))

beforeEach(() => {
  mockSend.mockReset()
  mockNetwork.mockReset()
})

it('retries a failed balance read once on the other Elastos node', async () => {
  mockSend.mockRejectedValueOnce({ code: 'SERVER_ERROR' }).mockResolvedValueOnce('0x14')
  mockNetwork.mockResolvedValue({ chainId: 20 })
  await expect(simpleRpcProvider.send('eth_getBalance', ['account', 'latest'])).resolves.toBe('0x14')
  expect(mockNetwork).toHaveBeenCalledWith('secondary')
  expect(mockSend.mock.calls).toEqual([
    ['primary', 'eth_getBalance', ['account', 'latest']],
    ['secondary', 'eth_getBalance', ['account', 'latest']],
  ])
})

it.each([
  ['eth_sendTransaction', { code: 'TIMEOUT' }],
  ['eth_sendRawTransaction', { code: 'SERVER_ERROR' }],
  ['eth_call', { code: 'SERVER_ERROR', body: 'reverted' }],
] as const)('does not replay %s after %p', async (method, failure) => {
  mockSend.mockRejectedValueOnce(failure)
  await expect(simpleRpcProvider.send(method, [])).rejects.toBe(failure)
  expect(mockSend).toHaveBeenCalledTimes(1)
  expect(mockNetwork).not.toHaveBeenCalled()
})

it('rejects a fallback on a different chain', async () => {
  const failure = { code: 'TIMEOUT' }
  mockSend.mockRejectedValueOnce(failure)
  mockNetwork.mockResolvedValue({ chainId: 1 })
  await expect(simpleRpcProvider.send('eth_call', [])).rejects.toBe(failure)
  expect(mockSend).toHaveBeenCalledTimes(1)
})
