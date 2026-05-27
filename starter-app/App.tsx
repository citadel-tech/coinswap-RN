import React from 'react'
import { SafeAreaView, StatusBar } from 'react-native'

import { HomeScreen } from './src/features/home/HomeScreen'

export default function App(): React.JSX.Element {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b1220' }}>
      <StatusBar barStyle="light-content" backgroundColor="#0b1220" />
      <HomeScreen />
    </SafeAreaView>
  )
}
