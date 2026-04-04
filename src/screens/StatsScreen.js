import React, { useState } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Text } from 'react-native-paper'
import TopBar from '../components/TopBar'
import { theme } from '../core/theme'

const MONTHLY = [
  { month: 'Jan', wins: 12, losses: 8, profit: 48 },
  { month: 'Feb', wins: 15, losses: 7, profit: 91 },
  { month: 'Mar', wins: 10, losses: 11, profit: -12 },
  { month: 'Apr', wins: 8, losses: 3, profit: 62 },
]

const BY_FORMAT = [
  { format: '2-Man PP', wins: 18, losses: 9, roi: '+42%' },
  { format: '3-Man PP', wins: 14, losses: 10, roi: '+28%' },
  { format: '4-Pick Flex', wins: 8, losses: 6, roi: '+18%' },
  { format: '5-Pick Lotto', wins: 5, losses: 9, roi: '-14%' },
]

const BY_STAT = [
  { stat: 'PRA', wins: 22, losses: 10, winRate: 69 },
  { stat: 'PR', wins: 14, losses: 8, winRate: 64 },
  { stat: 'PTS', wins: 12, losses: 11, winRate: 52 },
  { stat: 'AST', wins: 8, losses: 7, winRate: 53 },
  { stat: 'REB', wins: 9, losses: 6, winRate: 60 },
  { stat: 'FTM', wins: 11, losses: 3, winRate: 79 },
]

const STREAK = [
  { result: 'W', game: 'Jokic PRA' },
  { result: 'W', game: 'Tatum PRA' },
  { result: 'W', game: 'Adebayo PR' },
  { result: 'L', game: 'LeBron PTS' },
  { result: 'W', game: 'Fox AST' },
]

function StatCard({ label, value, sub, color }) {
  return (
    <View style={[styles.statCard, color && { borderColor: color + '44' }]}>
      <Text style={[styles.statValue, color && { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {sub && <Text style={styles.statSub}>{sub}</Text>}
    </View>
  )
}

function BarChart({ data }) {
  const maxWins = Math.max(...data.map(d => d.wins + d.losses))
  return (
    <View style={styles.chart}>
      {data.map((d, i) => {
        const total = d.wins + d.losses
        const winPct = total > 0 ? d.wins / total : 0
        return (
          <View key={i} style={styles.barGroup}>
            <Text style={[styles.barProfit, { color: d.profit >= 0 ? theme.colors.success : theme.colors.error }]}>
              {d.profit >= 0 ? '+' : ''}{d.profit}
            </Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { height: `${(total / maxWins) * 80}%`, backgroundColor: winPct >= 0.55 ? theme.colors.success : winPct >= 0.5 ? theme.colors.warning : theme.colors.error }]} />
            </View>
            <Text style={styles.barMonth}>{d.month}</Text>
            <Text style={styles.barRecord}>{d.wins}-{d.losses}</Text>
          </View>
        )
      })}
    </View>
  )
}

function FormatRow({ item }) {
  const isPos = item.roi.startsWith('+')
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{item.format}</Text>
      <Text style={styles.rowRecord}>{item.wins}-{item.losses}</Text>
      <Text style={[styles.rowRoi, { color: isPos ? theme.colors.success : theme.colors.error }]}>{item.roi}</Text>
    </View>
  )
}

function StatTypeRow({ item }) {
  const color = item.winRate >= 65 ? theme.colors.success : item.winRate >= 55 ? theme.colors.warning : theme.colors.error
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{item.stat}</Text>
      <Text style={styles.rowRecord}>{item.wins}-{item.losses}</Text>
      <View style={styles.winRateBar}>
        <View style={[styles.winRateFill, { width: `${item.winRate}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.rowRoi, { color }]}>{item.winRate}%</Text>
    </View>
  )
}

export default function StatsScreen() {
  const totalWins = MONTHLY.reduce((s, m) => s + m.wins, 0)
  const totalLosses = MONTHLY.reduce((s, m) => s + m.losses, 0)
  const totalProfit = MONTHLY.reduce((s, m) => s + m.profit, 0)
  const winRate = Math.round((totalWins / (totalWins + totalLosses)) * 100)
  const roi = Math.round((totalProfit / ((totalWins + totalLosses) * 10)) * 100)

  return (
    <View style={styles.screen}>
      <TopBar title="Performance Stats" />
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* Key Stats */}
        <View style={styles.statsGrid}>
          <StatCard label="RECORD" value={`${totalWins}-${totalLosses}`} color={theme.colors.primary} />
          <StatCard label="WIN RATE" value={`${winRate}%`} color={winRate >= 55 ? theme.colors.success : theme.colors.error} />
          <StatCard label="PROFIT" value={`$${totalProfit}`} color={totalProfit >= 0 ? theme.colors.success : theme.colors.error} />
          <StatCard label="ROI" value={`${roi >= 0 ? '+' : ''}${roi}%`} color={roi >= 0 ? theme.colors.success : theme.colors.error} />
        </View>

        {/* Recent Streak */}
        <Text style={styles.sectionHeader}>RECENT STREAK</Text>
        <View style={styles.streakRow}>
          {STREAK.map((s, i) => (
            <View key={i} style={[styles.streakDot, { backgroundColor: s.result === 'W' ? theme.colors.success : theme.colors.error }]}>
              <Text style={styles.streakLetter}>{s.result}</Text>
            </View>
          ))}
        </View>

        {/* Monthly Bar Chart */}
        <Text style={styles.sectionHeader}>MONTHLY BREAKDOWN</Text>
        <View style={styles.card}>
          <BarChart data={MONTHLY} />
        </View>

        {/* By Format */}
        <Text style={styles.sectionHeader}>BY FORMAT</Text>
        <View style={styles.card}>
          <View style={styles.rowHeader}>
            <Text style={styles.rowHeaderLabel}>FORMAT</Text>
            <Text style={styles.rowHeaderLabel}>W-L</Text>
            <Text style={styles.rowHeaderLabel}>ROI</Text>
          </View>
          {BY_FORMAT.map((item, i) => <FormatRow key={i} item={item} />)}
        </View>

        {/* By Stat Type */}
        <Text style={styles.sectionHeader}>BY STAT TYPE</Text>
        <View style={styles.card}>
          {BY_STAT.map((item, i) => <StatTypeRow key={i} item={item} />)}
        </View>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { flex: 1, paddingHorizontal: 14, paddingTop: 12 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 8 },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  statValue: { color: theme.colors.text, fontSize: 24, fontWeight: '900' },
  statLabel: { color: theme.colors.textMuted, fontSize: 10, fontWeight: '700', letterSpacing: 1, marginTop: 4 },
  statSub: { color: theme.colors.textMuted, fontSize: 11, marginTop: 2 },
  sectionHeader: { color: theme.colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 1, marginTop: 16, marginBottom: 8 },
  card: { backgroundColor: theme.colors.card, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: theme.colors.cardBorder },
  chart: { flexDirection: 'row', height: 140, alignItems: 'flex-end', justifyContent: 'space-around' },
  barGroup: { alignItems: 'center', flex: 1 },
  barTrack: { width: 28, height: 80, backgroundColor: theme.colors.border, borderRadius: 6, overflow: 'hidden', justifyContent: 'flex-end' },
  barFill: { width: '100%', borderRadius: 6 },
  barMonth: { color: theme.colors.textMuted, fontSize: 11, marginTop: 4 },
  barRecord: { color: theme.colors.text, fontSize: 10, fontWeight: '700' },
  barProfit: { fontSize: 11, fontWeight: '700', marginBottom: 2 },
  streakRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  streakDot: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  streakLetter: { color: '#fff', fontWeight: '900', fontSize: 14 },
  rowHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: theme.colors.border, marginBottom: 4 },
  rowHeaderLabel: { color: theme.colors.textMuted, fontSize: 10, fontWeight: '700', flex: 1, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: theme.colors.border + '44' },
  rowLabel: { color: theme.colors.text, fontSize: 13, fontWeight: '600', flex: 1 },
  rowRecord: { color: theme.colors.textMuted, fontSize: 12, flex: 1, textAlign: 'center' },
  rowRoi: { fontSize: 13, fontWeight: '700', flex: 1, textAlign: 'right' },
  winRateBar: { flex: 2, height: 6, backgroundColor: theme.colors.border, borderRadius: 3, marginHorizontal: 8, overflow: 'hidden' },
  winRateFill: { height: '100%', borderRadius: 3 },
})
