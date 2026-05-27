import { useCallback, useRef, useState } from 'react'

import {
  AddressType,
  CoinswapTaker,
  isNativeCoinswapAvailable,
  type Address,
  type Balances,
  type SwapParams,
  type SwapReport,
  type TakerInitConfig,
} from 'coinswap-react-native'

type UseCoinswapTaker = {
  address: Address | null
  balances: Balances | null
  isBusy: boolean
  lastSwapReport: SwapReport | null
  status: string
  initialize: (config: TakerInitConfig) => Promise<void>
  syncWallet: () => Promise<void>
  requestAddress: (type: 'P2WPKH' | 'P2TR') => Promise<void>
  runSwap: (params: SwapParams) => Promise<void>
  dispose: () => Promise<void>
}

export function useCoinswapTaker(): UseCoinswapTaker {
  const takerRef = useRef<CoinswapTaker | null>(null)

  const [isBusy, setIsBusy] = useState(false)
  const [status, setStatus] = useState('Idle')
  const [address, setAddress] = useState<Address | null>(null)
  const [balances, setBalances] = useState<Balances | null>(null)
  const [lastSwapReport, setLastSwapReport] = useState<SwapReport | null>(null)

  const initialize = useCallback(async (config: TakerInitConfig) => {
    setIsBusy(true)
    try {
      if (!isNativeCoinswapAvailable()) {
        throw new Error('Coinswap TurboModule is unavailable in this runtime.')
      }

      await CoinswapTaker.setupLogging(null, 'info')
      takerRef.current = await CoinswapTaker.init(config)
      setStatus('Taker initialized')
    } finally {
      setIsBusy(false)
    }
  }, [])

  const syncWallet = useCallback(async () => {
    if (!takerRef.current) {
      throw new Error('Taker is not initialized.')
    }

    setIsBusy(true)
    try {
      await takerRef.current.syncOfferbookAndWait()
      await takerRef.current.syncAndSave()
      setBalances(await takerRef.current.getBalances())
      setStatus('Wallet synced')
    } finally {
      setIsBusy(false)
    }
  }, [])

  const requestAddress = useCallback(async (type: 'P2WPKH' | 'P2TR') => {
    if (!takerRef.current) {
      throw new Error('Taker is not initialized.')
    }

    const addrType = type === 'P2TR' ? AddressType.P2TR : AddressType.P2WPKH
    const addr = await takerRef.current.getNextExternalAddress(addrType)
    setAddress(addr)
    setStatus(`Generated ${type} address`)
  }, [])

  const runSwap = useCallback(async (params: SwapParams) => {
    if (!takerRef.current) {
      throw new Error('Taker is not initialized.')
    }

    setIsBusy(true)
    try {
      const swapId = await takerRef.current.prepareCoinswap(params)
      const report = await takerRef.current.startCoinswap(swapId)
      setLastSwapReport(report)
      setStatus(`Swap finished: ${report.status}`)
    } finally {
      setIsBusy(false)
    }
  }, [])

  const dispose = useCallback(async () => {
    if (takerRef.current) {
      await takerRef.current.dispose()
      takerRef.current = null
    }
    setAddress(null)
    setBalances(null)
    setLastSwapReport(null)
    setStatus('Disposed')
  }, [])

  return {
    address,
    balances,
    isBusy,
    lastSwapReport,
    status,
    initialize,
    syncWallet,
    requestAddress,
    runSwap,
    dispose,
  }
}
