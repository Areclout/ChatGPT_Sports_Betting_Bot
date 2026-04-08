import React, { useState, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import { Text, Avatar } from 'react-native-paper'
import firebase from 'firebase/compat/app'
import 'firebase/compat/auth'
import { logoutUser } from '../api/auth-api'
import Button from '../components/Button'
import TopBar from '../components/TopBar'
import { theme } from '../core/theme'

export default function ProfileScreen() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser)
    })
    return unsubscribe
  }, [])

  const displayName = user?.displayName || 'User'
  const email = user?.email || ''
  const photoURL = user?.photoURL || null

  return (
    <>
      <TopBar title="Profile" />
      <View style={styles.container}>
        {photoURL ? (
          <Avatar.Image size={80} source={{ uri: photoURL }} style={styles.avatar} />
        ) : (
          <Avatar.Text
            size={80}
            label={displayName.charAt(0).toUpperCase()}
            style={styles.avatar}
          />
        )}
        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{email}</Text>
        <Button mode="contained" onPress={logoutUser} style={styles.button}>
          Logout
        </Button>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  avatar: {
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: theme.colors.secondary,
    marginBottom: 24,
  },
  button: {
    width: 160,
  },
})
