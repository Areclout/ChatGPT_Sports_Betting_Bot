import React, { useState, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import { DrawerItem, DrawerContentScrollView } from '@react-navigation/drawer'
import {
  Avatar,
  Title,
  Caption,
  Drawer,
  Text,
  TouchableRipple,
  Switch,
} from 'react-native-paper'
import firebase from 'firebase/compat/app'
import 'firebase/compat/auth'
import { SettingsIcon } from '../assets/icons'

export default function DrawerContent() {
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
    <DrawerContentScrollView>
      <View style={styles.drawerContent}>
        <View style={styles.userInfoSection}>
          {photoURL ? (
            <Avatar.Image size={80} source={{ uri: photoURL }} />
          ) : (
            <Avatar.Text
              size={80}
              label={displayName.charAt(0).toUpperCase()}
            />
          )}
          <Title style={styles.title}>{displayName}</Title>
          <Caption style={styles.caption}>{email}</Caption>
        </View>
        <Drawer.Section style={styles.drawerSection}>
          <DrawerItem
            label="Settings"
            icon={({ color }) => <SettingsIcon fill={color} />}
            onPress={() => {}}
          />
        </Drawer.Section>
        <Drawer.Section title="Preferences">
          <TouchableRipple onPress={() => {}}>
            <View style={styles.preference}>
              <Text>Notifications</Text>
              <View pointerEvents="none">
                <Switch value={false} />
              </View>
            </View>
          </TouchableRipple>
        </Drawer.Section>
      </View>
    </DrawerContentScrollView>
  )
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
  },
  userInfoSection: {
    paddingLeft: 20,
  },
  title: {
    marginTop: 20,
    fontWeight: 'bold',
  },
  caption: {
    fontSize: 14,
    lineHeight: 14,
  },
  drawerSection: {
    marginTop: 15,
  },
  preference: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
})
