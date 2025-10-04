import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Navigator from './Components/Navigator'

const App = () => {
  return (
    <SafeAreaView style={{flex:1}}>
      <Navigator/>
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({




})