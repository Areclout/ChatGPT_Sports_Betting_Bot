import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Text } from 'react-native-paper'
import { WebView } from 'react-native-webview'
import TopBar from '../components/TopBar'
import { theme } from '../core/theme'

export default function HomeScreen() {
  return (
    <>
      <TopBar title="Home" />
      <View style={styles.container}>
        <WebView
          source={{ uri: 'https://mainnet.dexsport.io/' }}
          style={styles.webview}
        />
        <Text style={styles.label}>
          Predictions powered by AI model
        </Text>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  webview: {
    width: '100%',
    flex: 1,
  },
  label: {
    fontSize: 13,
    color: theme.colors.secondary,
    padding: 8,
    textAlign: 'center',
  },
})
