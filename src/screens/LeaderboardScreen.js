import React, { useState } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Text, Avatar } from 'react-native-paper'
import TopBar from '../components/TopBar'
import { theme } from '../core/theme'

const LEADERS = [
  { rank: 1, name: 'SharpKing', record: '89-41', roi: '+68%', profit: 1240, tier: '🏆 ELITE', streak: 7 },
  { rank: 2, name: 'WA_Grinder', record: '76-38', roi: '+54%', profit: 890, tier: '💎 PRO', streak: 4 },
  { rank: 3, name: 'AnchorOnly', record: '68-35', roi: '+47%', profit: 720, tier: '💎 PRO', streak: 3 },
  { rank: 4, name: 'lywyndmadelon', record: '45-29', roi: '+31%', profit: 189, tier: '⭐ SHARP', streak: 3, isMe: true },
  { rank: 5, name: 'GradeGod', record: '61-40', roi: '+28%', profit: 510, tier: '⭐ SHARP', streak: 2 },
  { rank: 6, name: 'FlexFader', record: '55-42', roi: '+18%', profit: 290, tier: '⭐ SHARP', streak: 1 },
  { rank: 7, name: 'BlowoutBros', record: '48-40', roi: '+11%', profit: 160, tier: '📈 GRIND', streak: 0 },
  { rank: 8, name: 'TwoArmyTony', record: '44-41', roi: '+6%', profit: 80, tier: '📈 GRIND', streak: 0 },
  { rank: 9, name: 'PhaseRunner', record: '40-42', roi: '-3%', profit: -60, tier: '📊 CASUAL', streak: 0 },
  { rank: 10, name: 'BetAnything', record: '35-48', roi: '-18%', profit: -280, tier: '📊 CASUAL', streak: 0 },
]

const RANK_COLORS = {
  1: '#FFD700',
  2: '#C0C0C0',
  3: '#CD7F32',
}

function LeaderRow({ item, index }) {
  const rankColor = RANK_COLORS[item.rank] || theme.colors.textMuted
  const isPos = item.roi.startsWith('+')

  return (
    <View style={[styles.leaderRow, item.isMe && styles.leaderRowMe]}>
      <View style={styles.rankCol}>
        <Text style={[styles.rankText, { color: rankColor }]}>
          {item.rank <= 3 ? ['🥇', '🥈', '🥉'][item.rank - 1] : `#${item.rank}`}
        </Text>
      </View>
      <Avatar.Text
        size={36}
        label={item.name.charAt(0).toUpperCase()}
        style={[styles.avatar, item.isMe && { backgroundColor: theme.colors.primary }]}
      />
      <View style={styles.nameCol}>
        <Text style={[styles.leaderName, item.isMe && { color: theme.colors.primary }]}>
          {item.name} {item.isMe ? '← you' : ''}
        </Text>
        <Text style={styles.leaderTier}>{item.tier}</Text>
      </View>
      <View style={styles.statsCol}>
        <Text style={styles.leaderRecord}>{item.record}</Text>
        <Text style={[styles.leaderRoi, { color: isPos ? theme.colors.success : theme.colors.error }]}>{item.roi}</Text>
      </View>
      {item.streak > 0 && (
        <View style={styles.streakBadge}>
          <Text style={styles.streakText}>🔥{item.streak}</Text>
        </View>
      )}
    </View>
  )
}

export default function LeaderboardScreen({ navigation }) {
  const [period, setPeriod] = useState('SEASON')
  const periods = ['WEEK', 'MONTH', 'SEASON', 'ALL TIME']
  const me = LEADERS.find(l => l.isMe)

  return (
    <View style={styles.screen}>
      <TopBar title="Leaderboard" />
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* Period Filter */}
        <View style={styles.periodRow}>
          {periods.map(p => (
            <TouchableOpacity
              key={p}
              style={[styles.periodTab, period === p && styles.periodTabActive]}
              onPress={() => setPeriod(p)}
            >
              <Text style={[styles.periodText, period === p && styles.periodTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Your Rank Banner */}
        <View style={styles.myRankBanner}>
          <Text style={styles.myRankLabel}>YOUR RANK</Text>
          <Text style={styles.myRankNumber}>#{me.rank}</Text>
          <Text style={styles.myRankRecord}>{me.record} · {me.roi} · {me.tier}</Text>
        </View>

        {/* Top 3 Podium */}
        <View style={styles.podium}>
          {[LEADERS[1], LEADERS[0], LEADERS[2]].map((l, i) => {
            const heights = [80, 100, 70]
            const podiumRank = [2, 1, 3]
            const color = RANK_COLORS[podiumRank[i]]
            return (
              <View key={l.rank} style={styles.podiumSlot}>
                <Text style={styles.podiumEmoji}>{['🥈', '🥇', '🥉'][i]}</Text>
                <Text style={[styles.podiumName, { color }]}>{l.name}</Text>
                <View style={[styles.podiumBase, { height: heights[i], backgroundColor: color + '22', borderColor: color }]}>
                  <Text style={[styles.podiumRoi, { color }]}>{l.roi}</Text>
                </View>
              </View>
            )
          })}
        </View>

        {/* Full Table */}
        <Text style={styles.sectionHeader}>FULL RANKINGS — {period}</Text>
        <View style={styles.tableCard}>
          {LEADERS.map((l, i) => <LeaderRow key={l.rank} item={l} index={i} />)}
        </View>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { flex: 1, paddingHorizontal: 14, paddingTop: 12 },
  periodRow: { flexDirection: 'row', gap: 6, marginBottom: 14 },
  periodTab: { flex: 1, backgroundColor: theme.colors.surface, borderRadius: 8, paddingVertical: 7, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  periodTabActive: { backgroundColor: theme.colors.primary + '22', borderColor: theme.colors.primary },
  periodText: { color: theme.colors.textMuted, fontSize: 10, fontWeight: '700' },
  periodTextActive: { color: theme.colors.primary },
  myRankBanner: { backgroundColor: theme.colors.primary + '18', borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: theme.colors.primary + '44', alignItems: 'center' },
  myRankLabel: { color: theme.colors.primary, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  myRankNumber: { color: theme.colors.primary, fontSize: 36, fontWeight: '900' },
  myRankRecord: { color: theme.colors.textMuted, fontSize: 12, marginTop: 2 },
  podium: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 8, marginBottom: 20, height: 160 },
  podiumSlot: { flex: 1, alignItems: 'center' },
  podiumEmoji: { fontSize: 24, marginBottom: 4 },
  podiumName: { fontSize: 11, fontWeight: '700', marginBottom: 4, textAlign: 'center' },
  podiumBase: { width: '100%', borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  podiumRoi: { fontWeight: '900', fontSize: 14 },
  sectionHeader: { color: theme.colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 1, marginBottom: 8 },
  tableCard: { backgroundColor: theme.colors.card, borderRadius: 14, borderWidth: 1, borderColor: theme.colors.cardBorder, overflow: 'hidden' },
  leaderRow: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: theme.colors.border + '44', gap: 10 },
  leaderRowMe: { backgroundColor: theme.colors.primary + '0E' },
  rankCol: { width: 32, alignItems: 'center' },
  rankText: { fontSize: 14, fontWeight: '900' },
  avatar: { backgroundColor: theme.colors.surface },
  nameCol: { flex: 1 },
  leaderName: { color: theme.colors.text, fontSize: 13, fontWeight: '700' },
  leaderTier: { color: theme.colors.textMuted, fontSize: 11 },
  statsCol: { alignItems: 'flex-end' },
  leaderRecord: { color: theme.colors.text, fontSize: 12, fontWeight: '600' },
  leaderRoi: { fontSize: 12, fontWeight: '700' },
  streakBadge: { backgroundColor: theme.colors.error + '22', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  streakText: { color: theme.colors.error, fontSize: 11, fontWeight: '700' },
})
