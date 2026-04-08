import React, { useState, useEffect } from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import { DrawerContentScrollView } from '@react-navigation/drawer'
import { Avatar, Text, Switch } from 'react-native-paper'
import firebase from 'firebase/compat/app'
import 'firebase/compat/auth'
import { LeaderboardIcon, ArbitrageIcon, SettingsIcon } from '../assets/icons'
import { theme } from '../core/theme'
import { logoutUser } from '../api/auth-api'

function DrawerNavItem({ icon, label, onPress, badge }) {
  return (
    <TouchableOpacity style={styles.navItem} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.navIcon}>{icon}</View>
      <Text style={styles.navLabel}>{label}</Text>
      {badge && <View style={styles.navBadge}><Text style={styles.navBadgeText}>{badge}</Text></View>}
    </TouchableOpacity>
  )
}

export default function DrawerContent({ navigation }) {
  const [user, setUser] = useState(null)
  const [notif, setNotif] = useState(true)

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged(setUser)
    return unsubscribe
  }, [])

  const displayName = user?.displayName || 'User'
  const email = user?.email || ''
  const photoURL = user?.photoURL || null

  return (
    <DrawerContentScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        {photoURL ? (
          <Avatar.Image size={72} source={{ uri: photoURL }} />
        ) : (
          <Avatar.Text size={72} label={displayName.charAt(0).toUpperCase()} style={styles.avatar} />
        )}
        <Text style={styles.displayName}>{displayName}</Text>
        <Text style={styles.email}>{email}</Text>
        <View style={styles.tierBadge}>
          <Text style={styles.tierText}>⭐ SHARP TIER</Text>
        </View>
        <View style={styles.miniStats}>
          <View style={styles.miniStat}>
            <Text style={styles.miniStatVal}>45-29</Text>
            <Text style={styles.miniStatLabel}>RECORD</Text>
          </View>
          <View style={styles.miniStatDivider} />
          <View style={styles.miniStat}>
            <Text style={[styles.miniStatVal, { color: theme.colors.success }]}>+31%</Text>
            <Text style={styles.miniStatLabel}>ROI</Text>
          </View>
          <View style={styles.miniStatDivider} />
          <View style={styles.miniStat}>
            <Text style={styles.miniStatVal}>#4</Text>
            <Text style={styles.miniStatLabel}>RANK</Text>
          </View>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Nav Items */}
      <View style={styles.navSection}>
        <Text style={styles.navGroupLabel}>EXPLORE</Text>
        <DrawerNavItem
          icon={<LeaderboardIcon fill={theme.colors.textMuted} />}
          label="Leaderboard"
          badge="🔥"
          onPress={() => navigation.navigate('LeaderboardScreen')}
        />
        <DrawerNavItem
          icon={<ArbitrageIcon fill={theme.colors.textMuted} />}
          label="Arbitrage"
          badge="3"
          onPress={() => navigation.navigate('ArbitrageScreen')}
        />
        <DrawerNavItem
          icon={<SettingsIcon fill={theme.colors.textMuted} />}
          label="Settings"
          onPress={() => navigation.navigate('SettingsScreen')}
        />
      </View>

      <View style={styles.divider} />

      {/* Preferences */}
      <View style={styles.prefSection}>
        <Text style={styles.navGroupLabel}>PREFERENCES</Text>
        <View style={styles.prefRow}>
          <Text style={styles.prefLabel}>Notifications</Text>
          <Switch
            value={notif}
            onValueChange={setNotif}
            trackColor={{ true: theme.colors.primary }}
            thumbColor="#fff"
          />
        </View>
      </View>

      <View style={styles.divider} />

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logoutUser}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>

    </DrawerContentScrollView>
  )
}

const styles = StyleSheet.create({
  container: { backgroundColor: theme.colors.surface, flex: 1 },
  profileSection: { padding: 20, paddingTop: 30 },
  avatar: { backgroundColor: theme.colors.primary },
  displayName: { color: theme.colors.text, fontSize: 20, fontWeight: '800', marginTop: 12 },
  email: { color: theme.colors.textMuted, fontSize: 13, marginTop: 2 },
  tierBadge: { backgroundColor: theme.colors.primary + '22', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginTop: 8, borderWidth: 1, borderColor: theme.colors.primary + '44' },
  tierText: { color: theme.colors.primary, fontSize: 11, fontWeight: '700' },
  miniStats: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  miniStat: { flex: 1, alignItems: 'center' },
  miniStatVal: { color: theme.colors.text, fontSize: 15, fontWeight: '900' },
  miniStatLabel: { color: theme.colors.textMuted, fontSize: 9, fontWeight: '700', letterSpacing: 0.5, marginTop: 2 },
  miniStatDivider: { width: 1, height: 28, backgroundColor: theme.colors.border },
  divider: { height: 1, backgroundColor: theme.colors.border, marginVertical: 8 },
  navSection: { paddingHorizontal: 12 },
  navGroupLabel: { color: theme.colors.textMuted, fontSize: 10, fontWeight: '700', letterSpacing: 1, paddingHorizontal: 8, paddingVertical: 8 },
  navItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 8, borderRadius: 10, marginBottom: 2 },
  navIcon: { width: 28 },
  navLabel: { color: theme.colors.text, fontSize: 15, fontWeight: '600', flex: 1, marginLeft: 10 },
  navBadge: { backgroundColor: theme.colors.primary, borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  navBadgeText: { color: '#000', fontSize: 11, fontWeight: '700' },
  prefSection: { paddingHorizontal: 20 },
  prefRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10 },
  prefLabel: { color: theme.colors.text, fontSize: 14 },
  logoutBtn: { margin: 20, padding: 14, backgroundColor: theme.colors.error + '18', borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.error + '44' },
  logoutText: { color: theme.colors.error, fontWeight: '700', fontSize: 14 },
})
