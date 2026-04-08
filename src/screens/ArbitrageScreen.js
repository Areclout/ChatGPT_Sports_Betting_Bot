import React, { useState } from 'react'
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import { Text } from 'react-native-paper'
import TopBar from '../components/TopBar'
import { theme } from '../core/theme'

const SAMPLE_ARB = [
  {
    id: 'a1',
    event: 'BOS @ MIA — Game 1',
    prop: 'Tatum PTS OVER 27.5',
    bookA: { name: 'PrizePicks', line: 27.5, odds: '-110' },
    bookB: { name: 'DraftKings', line: 27.5, odds: '+100' },
    ev: '+4.2%',
    roi: '+8.1%',
    stakeA: 52,
    stakeB: 48,
    profit: 7.60,
    confidence: 'HIGH',
    expires: '2h 14m',
  },
  {
    id: 'a2',
    event: 'DEN @ OKC — Game 1',
    prop: 'Jokic REB OVER 12.5',
    bookA: { name: 'PrizePicks', line: 12.5, odds: '-115' },
    bookB: { name: 'FanDuel', line: 12.5, odds: '+108' },
    ev: '+2.8%',
    roi: '+5.4%',
    stakeA: 55,
    stakeB: 45,
    profit: 4.95,
    confidence: 'MEDIUM',
    expires: '3h 40m',
  },
  {
    id: 'a3',
    event: 'LAL @ SAC — Game 1',
    prop: 'LeBron AST OVER 7.5',
    bookA: { name: 'PrizePicks', line: 7.5, odds: '-120' },
    bookB: { name: 'BetMGM', line: 7.5, odds: '+112' },
    ev: '+1.9%',
    roi: '+3.7%',
    stakeA: 55,
    stakeB: 45,
    profit: 3.10,
    confidence: 'LOW',
    expires: '5h 20m',
  },
]

const EV_EXPLAINER = [
  { term: 'EV', def: 'Expected Value — how much profit you expect per $100 wagered on average.' },
  { term: 'ROI', def: 'Return on Investment — total profit / total stake across both books.' },
  { term: 'Stake A/B', def: 'How to split $100 between the two books to guarantee profit regardless of outcome.' },
  { term: 'Confidence', def: 'HIGH = both books are sharp lines. LOW = one book may be soft.' },
]

function ConfidenceBadge({ level }) {
  const map = {
    HIGH: theme.colors.success,
    MEDIUM: theme.colors.warning,
    LOW: theme.colors.error,
  }
  const color = map[level] || theme.colors.textMuted
  return (
    <View style={[styles.badge, { borderColor: color, backgroundColor: color + '18' }]}>
      <Text style={[styles.badgeText, { color }]}>{level}</Text>
    </View>
  )
}

function ArbCard({ arb }) {
  const [show, setShow] = useState(false)

  return (
    <TouchableOpacity style={styles.card} onPress={() => setShow(!show)} activeOpacity={0.85}>
      <View style={styles.cardTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.event}>{arb.event}</Text>
          <Text style={styles.prop}>{arb.prop}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.ev}>{arb.ev} EV</Text>
          <Text style={styles.expires}>⏱ {arb.expires}</Text>
        </View>
      </View>
      <View style={styles.bookRow}>
        <View style={styles.bookCard}>
          <Text style={styles.bookName}>{arb.bookA.name}</Text>
          <Text style={styles.bookOdds}>{arb.bookA.odds}</Text>
          <Text style={styles.bookStake}>Stake ${arb.stakeA}</Text>
        </View>
        <View style={styles.vsCol}>
          <Text style={styles.vsText}>VS</Text>
          <Text style={[styles.profit, { color: theme.colors.success }]}>+${arb.profit.toFixed(2)}</Text>
        </View>
        <View style={styles.bookCard}>
          <Text style={styles.bookName}>{arb.bookB.name}</Text>
          <Text style={styles.bookOdds}>{arb.bookB.odds}</Text>
          <Text style={styles.bookStake}>Stake ${arb.stakeB}</Text>
        </View>
      </View>
      <View style={styles.cardBottom}>
        <ConfidenceBadge level={arb.confidence} />
        <Text style={styles.roi}>ROI {arb.roi}</Text>
      </View>
      {show && (
        <View style={styles.detail}>
          <Text style={styles.detailText}>
            Bet ${arb.stakeA} on {arb.bookA.name} ({arb.bookA.odds}) and ${arb.stakeB} on {arb.bookB.name} ({arb.bookB.odds}).
            Guaranteed profit: ${arb.profit.toFixed(2)} regardless of outcome.
          </Text>
        </View>
      )}
    </TouchableOpacity>
  )
}

export default function ArbitrageScreen() {
  const [showGuide, setShowGuide] = useState(false)
  const totalProfit = SAMPLE_ARB.reduce((s, a) => s + a.profit, 0)

  return (
    <View style={styles.screen}>
      <TopBar title="Arbitrage" />
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* Summary */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{SAMPLE_ARB.length}</Text>
            <Text style={styles.summaryLabel}>LIVE OPPS</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={[styles.summaryValue, { color: theme.colors.success }]}>+${totalProfit.toFixed(2)}</Text>
            <Text style={styles.summaryLabel}>POTENTIAL</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={[styles.summaryValue, { color: theme.colors.primary }]}>{SAMPLE_ARB.filter(a => a.confidence === 'HIGH').length}</Text>
            <Text style={styles.summaryLabel}>HIGH CONF</Text>
          </View>
        </View>

        {/* Live Opportunities */}
        <Text style={styles.sectionHeader}>⚡ LIVE ARBITRAGE OPPORTUNITIES</Text>
        {SAMPLE_ARB.map(arb => <ArbCard key={arb.id} arb={arb} />)}

        {/* EV Guide */}
        <TouchableOpacity style={styles.guideToggle} onPress={() => setShowGuide(!showGuide)}>
          <Text style={styles.guideToggleText}>{showGuide ? '▲' : '▼'} Understanding EV & Arbitrage</Text>
        </TouchableOpacity>
        {showGuide && (
          <View style={styles.guideCard}>
            {EV_EXPLAINER.map((e, i) => (
              <View key={i} style={styles.guideRow}>
                <Text style={styles.guideTerm}>{e.term}</Text>
                <Text style={styles.guideDef}>{e.def}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ Arbitrage opportunities are time-sensitive. Lines move quickly. Always verify odds before placing.
          </Text>
        </View>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { flex: 1, paddingHorizontal: 14, paddingTop: 12 },
  summaryRow: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  summaryCard: { flex: 1, backgroundColor: theme.colors.card, borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.cardBorder },
  summaryValue: { color: theme.colors.text, fontSize: 22, fontWeight: '900' },
  summaryLabel: { color: theme.colors.textMuted, fontSize: 10, fontWeight: '700', letterSpacing: 1, marginTop: 2 },
  sectionHeader: { color: theme.colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 1, marginTop: 16, marginBottom: 8 },
  card: { backgroundColor: theme.colors.card, borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: theme.colors.cardBorder },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  event: { color: theme.colors.text, fontSize: 14, fontWeight: '700' },
  prop: { color: theme.colors.textMuted, fontSize: 12, marginTop: 2 },
  ev: { color: theme.colors.success, fontSize: 16, fontWeight: '900' },
  expires: { color: theme.colors.textMuted, fontSize: 11, marginTop: 2 },
  bookRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  bookCard: { flex: 1, backgroundColor: theme.colors.surface, borderRadius: 10, padding: 10, alignItems: 'center' },
  bookName: { color: theme.colors.textMuted, fontSize: 11, fontWeight: '700' },
  bookOdds: { color: theme.colors.text, fontSize: 16, fontWeight: '900', marginVertical: 2 },
  bookStake: { color: theme.colors.primary, fontSize: 12, fontWeight: '600' },
  vsCol: { alignItems: 'center' },
  vsText: { color: theme.colors.textMuted, fontSize: 11, fontWeight: '700' },
  profit: { fontSize: 18, fontWeight: '900', marginTop: 4 },
  cardBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  badge: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  roi: { color: theme.colors.success, fontSize: 13, fontWeight: '700' },
  detail: { backgroundColor: theme.colors.surface, borderRadius: 8, padding: 10, marginTop: 10 },
  detailText: { color: theme.colors.text, fontSize: 12, lineHeight: 18 },
  guideToggle: { backgroundColor: theme.colors.surface, borderRadius: 10, padding: 12, alignItems: 'center', marginTop: 8 },
  guideToggleText: { color: theme.colors.primary, fontWeight: '700', fontSize: 13 },
  guideCard: { backgroundColor: theme.colors.card, borderRadius: 12, padding: 14, marginTop: 8, borderWidth: 1, borderColor: theme.colors.cardBorder },
  guideRow: { marginBottom: 10 },
  guideTerm: { color: theme.colors.primary, fontSize: 13, fontWeight: '700' },
  guideDef: { color: theme.colors.textMuted, fontSize: 12, marginTop: 2 },
  disclaimer: { backgroundColor: theme.colors.warning + '14', borderRadius: 10, padding: 12, marginTop: 12, borderWidth: 1, borderColor: theme.colors.warning + '44' },
  disclaimerText: { color: theme.colors.warning, fontSize: 12 },
})
