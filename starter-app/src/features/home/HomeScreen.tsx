import React from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'

import { PrimaryButton } from '../../components/PrimaryButton'
import { defaultSwapParams, defaultTakerConfig } from '../../config/coinswapConfig'
import { formatError, formatSats } from '../../lib/format'
import { useCoinswapTaker } from '../coinswap/useCoinswapTaker'

export function HomeScreen(): React.JSX.Element {
  const { address, balances, dispose, initialize, isBusy, lastSwapReport, requestAddress, runSwap, status, syncWallet } =
    useCoinswapTaker()

  const withStatus = async (fn: () => Promise<void>): Promise<void> => {
    try {
      await fn()
    } catch (error) {
      console.error('Coinswap action failed:', error)
      alert(formatError(error))
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Coinswap RN Starter</Text>
      <Text style={styles.subtitle}>A minimal app shell to build on top of the Coinswap bindings.</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Lifecycle</Text>
        <PrimaryButton title="Init Taker" disabled={isBusy} onPress={() => withStatus(() => initialize(defaultTakerConfig))} />
        <PrimaryButton title="Sync Wallet" disabled={isBusy} onPress={() => withStatus(syncWallet)} />
        <PrimaryButton title="Dispose" disabled={isBusy} onPress={() => withStatus(dispose)} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Address + Swap</Text>
        <PrimaryButton title="Get P2WPKH Address" disabled={isBusy} onPress={() => withStatus(() => requestAddress('P2WPKH'))} />
        <PrimaryButton title="Get P2TR Address" disabled={isBusy} onPress={() => withStatus(() => requestAddress('P2TR'))} />
        <PrimaryButton title="Run Demo Swap" disabled={isBusy} onPress={() => withStatus(() => runSwap(defaultSwapParams))} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>State</Text>
        <Text style={styles.item}>Status: {status}</Text>
        <Text style={styles.item}>Address: {address?.address ?? '-'}</Text>
        <Text style={styles.item}>Spendable: {balances ? formatSats(balances.spendable) : '-'}</Text>
        <Text style={styles.item}>Last Swap: {lastSwapReport?.status ?? '-'}</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
  },
  title: {
    color: '#e2e8f0',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 16,
  },
  section: {
    backgroundColor: '#111827',
    borderRadius: 12,
    marginBottom: 14,
    padding: 14,
  },
  sectionTitle: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  item: {
    color: '#cbd5e1',
    fontSize: 13,
    marginBottom: 5,
  },
})
