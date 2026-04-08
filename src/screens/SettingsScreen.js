import React, { useState } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native'
import { Text, Avatar } from 'react-native-paper'
import TopBar from '../components/TopBar'
import { theme } from '../core/theme'
import { logoutUser } from '../api/auth-api'

function SettingRow({ label, sub, onPress, right, danger }) {
  return (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={onPress ? 0.7 : 1}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.settingLabel, danger && { color: theme.colors.error }]}>{label}</Text>
        {sub && <Text style={styles.settingSub}>{sub}</Text>}
      </View>
      {right}
    </TouchableOpacity>
  )
}

function SectionHeader({ title }) {
  return <Text style={styles.sectionHeader}>{title}</Text>
}

export default function SettingsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true)
  const [slipAlerts, setSlipAlerts] = useState(true)
  const [leaderboardAlerts, setLeaderboardAlerts] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
  const [autoPhase, setAutoPhase] = useState(true)
  const [slipSize, setSlipSize] = useState('$10')

  const slipOptions = ['$5', '$10', '$20', '$50', '$100']

  return (
    <View style={styles.screen}>
      <TopBar title="Settings" />
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 60 }}>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Avatar.Text size={60} label="L" style={styles.avatar} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>lywyndmadelon</Text>
            <Text style={styles.profileEmail}>lywyndmadelon@gmail.com</Text>
            <View style={styles.tierBadge}>
              <Text style={styles.tierText}>⭐ SHARP TIER</Text>
            </View>
          </View>
        </View>

        {/* WA SYSTEM */}
        <SectionHeader title="WA SYSTEM" />
        <View style={styles.card}>
          <SettingRow
            label="Auto-Initiate Phasing"
            sub="Automatically run Phase 1–4 on model upload"
            right={<Switch value={autoPhase} onValueChange={setAutoPhase} trackColor={{ true: theme.colors.primary }} thumbColor="#fff" />}
          />
          <SettingRow
            label="Default Slip Size"
            sub={`Current: ${slipSize} per leg`}
            right={
              <View style={styles.slipOptions}>
                {slipOptions.map(o => (
                  <TouchableOpacity
                    key={o}
                    style={[styles.slipOpt, slipSize === o && styles.slipOptActive]}
                    onPress={() => setSlipSize(o)}
                  >
                    <Text style={[styles.slipOptText, slipSize === o && styles.slipOptTextActive]}>{o}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            }
          />
          <SettingRow
            label="Flask API Endpoint"
            sub="Not connected — tap to configure"
            onPress={() => {}}
            right={<Text style={styles.arrow}>›</Text>}
          />
        </View>

        {/* NOTIFICATIONS */}
        <SectionHeader title="NOTIFICATIONS" />
        <View style={styles.card}>
          <SettingRow
            label="Push Notifications"
            sub="Master toggle for all alerts"
            right={<Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: theme.colors.primary }} thumbColor="#fff" />}
          />
          <SettingRow
            label="Slip Result Alerts"
            sub="Notified when a pick hits or misses"
            right={<Switch value={slipAlerts} onValueChange={setSlipAlerts} trackColor={{ true: theme.colors.primary }} thumbColor="#fff" />}
          />
          <SettingRow
            label="Leaderboard Changes"
            sub="Notified when your rank changes"
            right={<Switch value={leaderboardAlerts} onValueChange={setLeaderboardAlerts} trackColor={{ true: theme.colors.primary }} thumbColor="#fff" />}
          />
        </View>

        {/* APPEARANCE */}
        <SectionHeader title="APPEARANCE" />
        <View style={styles.card}>
          <SettingRow
            label="Dark Mode"
            sub="Optimized for sports betting"
            right={<Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ true: theme.colors.primary }} thumbColor="#fff" />}
          />
        </View>

        {/* ACCOUNT */}
        <SectionHeader title="ACCOUNT" />
        <View style={styles.card}>
          <SettingRow label="Change Password" onPress={() => navigation.navigate('ResetPasswordScreen')} right={<Text style={styles.arrow}>›</Text>} />
          <SettingRow label="Privacy Policy" onPress={() => {}} right={<Text style={styles.arrow}>›</Text>} />
          <SettingRow label="Terms of Service" onPress={() => {}} right={<Text style={styles.arrow}>›</Text>} />
          <SettingRow label="Version" sub="v1.0.0" />
        </View>

        {/* DANGER ZONE */}
        <SectionHeader title="DANGER ZONE" />
        <View style={styles.card}>
          <SettingRow
            label="Sign Out"
            danger
            onPress={logoutUser}
            right={<Text style={[styles.arrow, { color: theme.colors.error }]}>›</Text>}
          />
          <SettingRow
            label="Delete Account"
            sub="Permanently removes all data"
            danger
            onPress={() => {}}
            right={<Text style={[styles.arrow, { color: theme.colors.error }]}>›</Text>}
          />
        </View>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { flex: 1, paddingHorizontal: 14, paddingTop: 12 },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: theme.colors.primary + '44',
    gap: 14,
  },
  avatar: { backgroundColor: theme.colors.primary },
  profileInfo: { flex: 1 },
  profileName: { color: theme.colors.text, fontSize: 18, fontWeight: '800' },
  profileEmail: { color: theme.colors.textMuted, fontSize: 12, marginTop: 2 },
  tierBadge: { backgroundColor: theme.colors.primary + '22', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start', marginTop: 6, borderWidth: 1, borderColor: theme.colors.primary + '44' },
  tierText: { color: theme.colors.primary, fontSize: 11, fontWeight: '700' },
  sectionHeader: { color: theme.colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 1, marginTop: 16, marginBottom: 6 },
  card: { backgroundColor: theme.colors.card, borderRadius: 14, borderWidth: 1, borderColor: theme.colors.cardBorder, overflow: 'hidden' },
  settingRow: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderBottomColor: theme.colors.border + '44', gap: 10 },
  settingLabel: { color: theme.colors.text, fontSize: 14, fontWeight: '600' },
  settingSub: { color: theme.colors.textMuted, fontSize: 12, marginTop: 2 },
  arrow: { color: theme.colors.textMuted, fontSize: 20 },
  slipOptions: { flexDirection: 'row', gap: 4, flexWrap: 'wrap', maxWidth: 180 },
  slipOpt: { backgroundColor: theme.colors.surface, borderRadius: 6, paddingHorizontal: 7, paddingVertical: 4, borderWidth: 1, borderColor: theme.colors.border },
  slipOptActive: { backgroundColor: theme.colors.primary + '22', borderColor: theme.colors.primary },
  slipOptText: { color: theme.colors.textMuted, fontSize: 11, fontWeight: '700' },
  slipOptTextActive: { color: theme.colors.primary },
})
