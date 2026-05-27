import type { SwapParams, TakerInitConfig } from 'coinswap-react-native'

export const defaultTakerConfig: TakerInitConfig = {
  dataDir: null,
  walletFileName: 'demo_wallet',
  rpcConfig: {
    url: 'localhost:18442',
    username: 'user',
    password: 'password',
    walletName: 'demo_wallet',
  },
  controlPort: 9051,
  torAuthPassword: 'coinswap',
  zmqAddr: 'tcp://127.0.0.1:28332',
  password: '',
}

export const defaultSwapParams: SwapParams = {
  protocol: 'Legacy',
  sendAmount: 500_000n,
  makerCount: 2,
  txCount: 1,
  requiredConfirms: 1,
}
