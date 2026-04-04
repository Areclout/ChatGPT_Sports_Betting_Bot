import React, { useState } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native'
import { Text } from 'react-native-paper'
import TopBar from '../components/TopBar'
import { theme } from '../core/theme'

const SAMPLE_SLIPS = [
  {
    id: 's1',
    date: 'Apr 4 2026',
    type: '2-Man PP',
    entry: 10,
    payout: 30,
    status: 'WON',
    legs: [
      { player: 'Nikola Jokic', prop: 'PRA OVER 52.5', grade: 93, status: 'HIT', result: '58.0' },
      { player: 'Jayson Tatum', prop: 'PRA OVER 45.5', grade: 88, status: 'HIT', result: '49.0' },
    ],
  },
  {
    id: 's2',
    date: 'Apr 3 2026',
    type: '3-Man PP',
    entry: 20,
    payout: 100,
    status: 'ACTIVE',
    legs: [
      { player: 'Bam Adebayo', prop: 'PR OVER 26.5', grade: 74, status: 'PENDING', result: null },
      { player: 'Jayson Tatum', prop: 'PTS OVER 27.5', grade: 81, status: 'PENDING', result: null },
      { player: 'Nikola Jokic', prop: 'AST OVER 8.5', grade: 85, status: 'PENDING', result: null },
    ],
  },
  {
    id: 's3',
    date: 'Apr 2 2026',
    type: '2-Man PP',
    entry: 10,
    payout: 0,
    status: 'LOST',
    legs: [
      { player: 'LeBron James', prop: 'PTS OVER 24.5', grade: 71, status: 'MISS', result: '19.0' },
      { player: 'De\'Aaron Fox', prop: 'AST OVER 6.5', grade: 62, status: 'HIT', result: '8.0' },
    ],
  },
]

function StatusBadge({ status }) {
  const map = {
    WON: { bg: theme.colors.success + '22', color: theme.colors.success, label: '✅ WON' },
    LOST: { bg: theme.colors.error + '22', color: theme.colors.error, label: '❌ LOST' },
    ACTIVE: { bg: theme.colors.primary + '22', color: theme.colors.primary, label: '⚡ ACTIVE' },
    PUSHED: { bg: theme.colors.textMuted + '22', color: theme.colors.textMuted, label: '↔️ PUSH' },
  }
  const s = map[status] || map.ACTIVE
  return (
    <View style={[styles.statusBadge, { backgroundColor: s.bg, borderColor: s.color }]}>
      <Text style={[styles.statusText, { color: s.color }]}>{s.label}</Text>
    </View>
  )
}

function LegRow({ leg }) {
  const resultColor =
    leg.status === 'HIT' ? theme.colors.success :
    leg.status === 'MISS' ? theme.colors.error :
    theme.colors.textMuted

  return (
    <View style={styles.legRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.legPlayer}>{leg.player}</Text>
        <Text style={styles.legProp}>{leg.prop}</Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={[styles.legStatus, { color: resultColor }]}>{leg.status}</Text>
        {leg.result && <Text style={styles.legResult}>{leg.result}</Text>}
      </View>
    </View>
  )
}

function SlipCard({ slip }) {
  const [expanded, setExpanded] = useState(false)
  const isWon = slip.status === 'WON'
  const isActive = slip.status === 'ACTIVE'

  return (
    <TouchableOpacity style={styles.slipCard} onPress={() => setExpanded(!expanded)} activeOpacity={0.8}>
      <View style={styles.slipTop}>
        <View>
          <Text style={styles.slipType}>{slip.type}</Text>
          <Text style={styles.slipDate}>{slip.date}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <StatusBadge status={slip.status} />
          <Text style={styles.slipMoney}>
            ${slip.entry} → {isWon ? <Text style={{ color: theme.colors.success }}>+${slip.payout - slip.entry}</Text> : isActive ? <Text style={{ color: theme.colors.primary }}>${slip.payout} potential</Text> : <Text style={{ color: theme.colors.error }}>-${slip.entry}</Text>}
          </Text>
        </View>
      </View>
      {expanded && (
        <View style={styles.legsContainer}>
          <View style={styles.divider} />
          {slip.legs.map((leg, i) => <LegRow key={i} leg={leg} />)}
        </View>
      )}
      <Text style={styles.expandHint}>{expanded ? '▲ hide legs' : '▼ show legs'}</Text>
    </TouchableOpacity>
  )
}

export default function PicksScreen() {
  const [filter, setFilter] = useState('ALL')
  const filters = ['ALL', 'ACTIVE', 'WON', 'LOST']

  const filtered = filter === 'ALL' ? SAMPLE_SLIPS : SAMPLE_SLIPS.filter(s => s.status === filter)
  const wins = SAMPLE_SLIPS.filter(s => s.status === 'WON').length
  const total = SAMPLE_SLIPS.filter(s => s.status !== 'ACTIVE').length
  const winRate = total > 0 ? Math.round((wins / total) * 100) : 0

  return (
    <View style={styles.screen}>
      <TopBar title="My Picks" />
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* Summary Row */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{wins}-{total - wins}</Text>
            <Text style={styles.summaryLabel}>RECORD</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={[styles.summaryValue, { color: winRate >= 55 ? theme.colors.success : theme.colors.error }]}>{winRate}%</Text>
            <Text style={styles.summaryLabel}>WIN RATE</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={[styles.summaryValue, { color: theme.colors.primary }]}>
              {SAMPLE_SLIPS.filter(s => s.status === 'ACTIVE').length}
            </Text>
            <Text style={styles.summaryLabel}>ACTIVE</Text>
          </View>
        </View>

        {/* Filter Tabs */}
        <View style={styles.filterRow}>
          {filters.map(f => (
            <TouchableOpacity
              key={f}
              style={[styles.filterTab, filter === f && styles.filterTabActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Slips */}
        {filtered.map(slip => <SlipCard key={slip.id} slip={slip} />)}
        {filtered.length === 0 && (
          <Text style={styles.emptyText}>No {filter.toLowerCase()} picks yet.</Text>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { flex: 1, paddingHorizontal: 14, paddingTop: 12 },
  summaryRow: { flexDirection: 'row', marginBottom: 16, gap: 10 },
  summaryCard: { flex: 1, backgroundColor: theme.colors.card, borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.cardBorder },
  summaryValue: { color: theme.colors.text, fontSize: 22, fontWeight: '900' },
  summaryLabel: { color: theme.colors.textMuted, fontSize: 10, fontWeight: '700', letterSpacing: 1, marginTop: 2 },
  filterRow: { flexDirection: 'row', marginBottom: 14, gap: 8 },
  filterTab: { flex: 1, backgroundColor: theme.colors.surface, borderRadius: 8, paddingVertical: 8, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  filterTabActive: { backgroundColor: theme.colors.primary + '22', borderColor: theme.colors.primary },
  filterText: { color: theme.colors.textMuted, fontSize: 12, fontWeight: '700' },
  filterTextActive: { color: theme.colors.primary },
  slipCard: { backgroundColor: theme.colors.card, borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: theme.colors.cardBorder },
  slipTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  slipType: { color: theme.colors.text, fontSize: 16, fontWeight: '700' },
  slipDate: { color: theme.colors.textMuted, fontSize: 12, marginTop: 2 },
  slipMoney: { color: theme.colors.text, fontSize: 13, marginTop: 4 },
  statusBadge: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  statusText: { fontSize: 11, fontWeight: '700' },
  legsContainer: { marginTop: 8 },
  divider: { height: 1, backgroundColor: theme.colors.border, marginBottom: 10 },
  legRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: theme.colors.border + '44' },
  legPlayer: { color: theme.colors.text, fontSize: 13, fontWeight: '700' },
  legProp: { color: theme.colors.textMuted, fontSize: 12 },
  legStatus: { fontSize: 12, fontWeight: '700' },
  legResult: { color: theme.colors.textMuted, fontSize: 12 },
  expandHint: { color: theme.colors.primary, fontSize: 11, textAlign: 'center', marginTop: 8 },
  emptyText: { color: theme.colors.textMuted, textAlign: 'center', marginTop: 40 },
})
