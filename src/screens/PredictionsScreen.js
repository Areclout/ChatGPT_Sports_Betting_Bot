import React, { useState } from 'react'
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native'
import { Text } from 'react-native-paper'
import TopBar from '../components/TopBar'
import { theme } from '../core/theme'

// ─── Sample WA System data (replace with Flask API response) ──────────────────
const SAMPLE_GAMES = [
  { id: 'g1', home: 'BOS', away: 'MIA', spread: 4.5, ou: 228, blowoutTag: '✅ COMPETITIVE', blowoutColor: theme.colors.blowoutCompetitive, paceTag: '🔥 HIGH', armyHome: 'WINNING', armyAway: 'LOSING' },
  { id: 'g2', home: 'LAL', away: 'SAC', spread: 9.5, ou: 235, blowoutTag: '☠️ HIGH', blowoutColor: theme.colors.blowoutHigh, paceTag: '🚀 FAST', armyHome: 'WINNING', armyAway: 'LOSING' },
  { id: 'g3', home: 'DEN', away: 'OKC', spread: 3.0, ou: 218, blowoutTag: '✅ COMPETITIVE', blowoutColor: theme.colors.blowoutCompetitive, paceTag: '🎯 STANDARD', armyHome: 'WINNING', armyAway: 'LOSING' },
]

const SAMPLE_PLAYERS = [
  { id: 'p1', player: 'Jayson Tatum', team: 'BOS', opp: 'MIA', pos: 'SF', label: 'CONTENDER', format: 'PRA', dvp: '24/30', model: 48.5, line: 45.5, cushion: 3.0, army: '🏆 WINNING', blowout: '✅ COMPETITIVE', grade: 88, tier: 'A', trustTier: '✅ PP ELIGIBLE', risk: 4, phase3: 'DEPLOY', pfL5: '80%', pfL10: '75%', pfH2H: '67%' },
  { id: 'p2', player: 'Bam Adebayo', team: 'MIA', opp: 'BOS', pos: 'C', label: 'CONTENDER', format: 'PR', dvp: '22/30', model: 28.2, line: 26.5, cushion: 1.7, army: '⚔️ LOSING', blowout: '✅ COMPETITIVE', grade: 74, tier: 'B', trustTier: '⚠️ FLEX', risk: 5, phase3: 'DEPLOY', pfL5: '60%', pfL10: '65%', pfH2H: '50%' },
  { id: 'p3', player: 'LeBron James', team: 'LAL', opp: 'SAC', pos: 'SF', label: 'CONDITIONAL', format: '1H PTS', dvp: '18/30', model: 26.0, line: 24.5, cushion: 1.5, army: '🏆 WINNING', blowout: '☠️ HIGH', grade: 71, tier: 'B', trustTier: '⚠️ FLEX', risk: 6, phase3: 'REFORMAT → 1H', pfL5: '70%', pfL10: '72%', pfH2H: '55%' },
  { id: 'p4', player: 'De\'Aaron Fox', team: 'SAC', opp: 'LAL', pos: 'PG', label: 'ELIMINATED', format: 'PTS', dvp: '8/30', model: 22.0, line: 24.5, cushion: -2.5, army: '⚔️ LOSING', blowout: '☠️ HIGH', grade: 41, tier: 'F', trustTier: '❌ DNP', risk: 9, phase3: 'ELIMINATE', pfL5: '40%', pfL10: '45%', pfH2H: '22%' },
  { id: 'p5', player: 'Nikola Jokic', team: 'DEN', opp: 'OKC', pos: 'C', label: 'CONTENDER', format: 'PRA', dvp: '28/30', model: 56.0, line: 52.5, cushion: 3.5, army: '🏆 WINNING', blowout: '✅ COMPETITIVE', grade: 93, tier: 'S', trustTier: '🔒 PP ANCHOR', risk: 2, phase3: 'DEPLOY', pfL5: '100%', pfL10: '90%', pfH2H: '83%' },
]

const SLIP_BOARD = SAMPLE_PLAYERS.filter(p => p.phase3 === 'DEPLOY').sort((a, b) => b.grade - a.grade)

// ─── Sub-components ───────────────────────────────────────────────────────────

function PhaseTab({ phases, active, onPress }) {
  return (
    <View style={styles.phaseTabRow}>
      {phases.map((p, i) => (
        <TouchableOpacity
          key={i}
          style={[styles.phaseTab, active === i && styles.phaseTabActive]}
          onPress={() => onPress(i)}
        >
          <Text style={[styles.phaseTabText, active === i && styles.phaseTabTextActive]}>
            {p}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

function BlowoutBadge({ tag, color }) {
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <Text style={[styles.badgeText, { color }]}>{tag}</Text>
    </View>
  )
}

function LabelBadge({ label }) {
  const map = {
    CONTENDER: { color: theme.colors.success, text: '✅ CONTENDER' },
    CONDITIONAL: { color: theme.colors.warning, text: '⚠️ CONDITIONAL' },
    ELIMINATED: { color: theme.colors.error, text: '❌ ELIMINATED' },
    GATE4: { color: theme.colors.anchor, text: '⏸️ GATE 4' },
    'AUTO-FADE': { color: theme.colors.error, text: '🚫 AUTO-FADE' },
  }
  const style = map[label] || map.CONTENDER
  return (
    <View style={[styles.badge, { borderColor: style.color }]}>
      <Text style={[styles.badgeText, { color: style.color }]}>{style.text}</Text>
    </View>
  )
}

function GradeBadge({ tier, trustTier }) {
  const colorMap = {
    S: theme.colors.gradeAnchor,
    A: theme.colors.gradeEligible,
    B: theme.colors.gradeFlex,
    C: theme.colors.gradeFiller,
    F: theme.colors.gradeDNP,
  }
  return (
    <View style={[styles.gradeBadge, { backgroundColor: colorMap[tier] + '22', borderColor: colorMap[tier] }]}>
      <Text style={[styles.gradeBadgeText, { color: colorMap[tier] }]}>{trustTier}</Text>
    </View>
  )
}

function GameCard({ game }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <Text style={styles.gameTitle}>{game.away} @ {game.home}</Text>
        <Text style={styles.gameOu}>O/U {game.ou}</Text>
      </View>
      <View style={styles.cardRow}>
        <BlowoutBadge tag={game.blowoutTag} color={
          game.blowoutTag.includes('COMPETITIVE') ? theme.colors.blowoutCompetitive :
          game.blowoutTag.includes('HIGH') ? theme.colors.blowoutHigh :
          game.blowoutTag.includes('EXTREME') ? theme.colors.blowoutExtreme :
          theme.colors.blowoutModerate
        } />
        <Text style={styles.paceTag}>{game.paceTag}</Text>
      </View>
      <View style={styles.cardRow}>
        <Text style={styles.armyText}>🏆 {game.home} · ⚔️ {game.away}</Text>
        <Text style={styles.spreadText}>Spread: {game.spread}</Text>
      </View>
    </View>
  )
}

function PlayerTriageCard({ player }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <View>
          <Text style={styles.playerName}>{player.player}</Text>
          <Text style={styles.playerSub}>{player.team} vs {player.opp} · {player.pos} · {player.army}</Text>
        </View>
        <LabelBadge label={player.label} />
      </View>
      <View style={styles.cardRow}>
        <Text style={styles.metaText}>Format: <Text style={styles.metaVal}>{player.format}</Text></Text>
        <Text style={styles.metaText}>DVP: <Text style={styles.metaVal}>{player.dvp}</Text></Text>
        <Text style={styles.metaText}>Cushion: <Text style={[styles.metaVal, { color: player.cushion >= 2 ? theme.colors.success : player.cushion >= 1.5 ? theme.colors.warning : theme.colors.error }]}>{player.cushion}</Text></Text>
      </View>
    </View>
  )
}

function GradeCard({ player }) {
  const gradeColor =
    player.grade >= 90 ? theme.colors.gradeAnchor :
    player.grade >= 80 ? theme.colors.gradeEligible :
    player.grade >= 70 ? theme.colors.gradeFlex :
    player.grade >= 65 ? theme.colors.gradeFiller :
    theme.colors.gradeDNP

  return (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.playerName}>{player.player}</Text>
          <Text style={styles.playerSub}>{player.team} vs {player.opp} · {player.format}</Text>
        </View>
        <View style={[styles.gradeCircle, { borderColor: gradeColor }]}>
          <Text style={[styles.gradeNumber, { color: gradeColor }]}>{player.grade}</Text>
        </View>
      </View>
      <GradeBadge tier={player.tier} trustTier={player.trustTier} />
      <View style={[styles.cardRow, { marginTop: 10 }]}>
        <Text style={styles.metaText}>Model: <Text style={styles.metaVal}>{player.model}</Text></Text>
        <Text style={styles.metaText}>Line: <Text style={styles.metaVal}>{player.line}</Text></Text>
        <Text style={styles.metaText}>Risk: <Text style={[styles.metaVal, { color: player.risk <= 3 ? theme.colors.success : player.risk <= 6 ? theme.colors.warning : theme.colors.error }]}>{player.risk}/10</Text></Text>
      </View>
      <View style={styles.pfRow}>
        <View style={styles.pfStat}><Text style={styles.pfLabel}>L5</Text><Text style={styles.pfVal}>{player.pfL5}</Text></View>
        <View style={styles.pfStat}><Text style={styles.pfLabel}>L10</Text><Text style={styles.pfVal}>{player.pfL10}</Text></View>
        <View style={styles.pfStat}><Text style={styles.pfLabel}>H2H</Text><Text style={[styles.pfVal, { color: parseInt(player.pfH2H) >= 67 ? theme.colors.success : parseInt(player.pfH2H) === 0 ? theme.colors.error : theme.colors.warning }]}>{player.pfH2H}</Text></View>
      </View>
    </View>
  )
}

function ClearanceCard({ player }) {
  const verdictColor =
    player.phase3 === 'DEPLOY' ? theme.colors.success :
    player.phase3.startsWith('REFORMAT') ? theme.colors.warning :
    theme.colors.error

  const verdictIcon =
    player.phase3 === 'DEPLOY' ? '✅' :
    player.phase3.startsWith('REFORMAT') ? '🔄' : '❌'

  return (
    <View style={[styles.card, { borderLeftWidth: 3, borderLeftColor: verdictColor }]}>
      <View style={styles.cardRow}>
        <View>
          <Text style={styles.playerName}>{player.player}</Text>
          <Text style={styles.playerSub}>{player.team} · Grade {player.grade} · {player.trustTier}</Text>
        </View>
        <View style={[styles.verdictBadge, { backgroundColor: verdictColor + '22', borderColor: verdictColor }]}>
          <Text style={[styles.verdictText, { color: verdictColor }]}>{verdictIcon} {player.phase3}</Text>
        </View>
      </View>
    </View>
  )
}

function SlipCard({ player }) {
  const gradeColor =
    player.grade >= 90 ? theme.colors.gradeAnchor :
    player.grade >= 80 ? theme.colors.gradeEligible :
    theme.colors.gradeFlex

  return (
    <View style={[styles.card, { borderColor: gradeColor }]}>
      <View style={styles.cardRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.playerName}>{player.player}</Text>
          <Text style={styles.playerSub}>{player.team} vs {player.opp}</Text>
        </View>
        <View style={[styles.gradeCircle, { borderColor: gradeColor }]}>
          <Text style={[styles.gradeNumber, { color: gradeColor }]}>{player.grade}</Text>
        </View>
      </View>
      <View style={styles.cardRow}>
        <Text style={styles.slipProp}>{player.format} — Line {player.line} (Model {player.model})</Text>
      </View>
      <View style={styles.cardRow}>
        <GradeBadge tier={player.tier} trustTier={player.trustTier} />
        <Text style={styles.armyTag}>{player.army}</Text>
      </View>
    </View>
  )
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function PredictionsScreen() {
  const [activePhase, setActivePhase] = useState(0)
  const phases = ['PHASE 1\nTRIAGE', 'PHASE 2\nGRADES', 'PHASE 3\nCLEARANCE', 'SLIP\nBOARD']

  return (
    <View style={styles.screen}>
      <TopBar title="WA System — Predictions" />
      <View style={styles.systemBanner}>
        <Text style={styles.bannerText}>⚡ AUTONOMOUS SYSTEM ACTIVE — Upload model + roster to initiate phasing</Text>
      </View>
      <PhaseTab phases={phases} active={activePhase} onPress={setActivePhase} />
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* PHASE 1 — TRIAGE */}
        {activePhase === 0 && (
          <View>
            <Text style={styles.sectionHeader}>🏟 GAME ENVIRONMENT TABLE</Text>
            {SAMPLE_GAMES.map(g => <GameCard key={g.id} game={g} />)}
            <Text style={styles.sectionHeader}>🎯 PLAYER TRIAGE</Text>
            {SAMPLE_PLAYERS.map(p => <PlayerTriageCard key={p.id} player={p} />)}
          </View>
        )}

        {/* PHASE 2 — DEEP GRADE */}
        {activePhase === 1 && (
          <View>
            <Text style={styles.sectionHeader}>📊 CLEAN ADVANCES — DEEP GRADE</Text>
            {SAMPLE_PLAYERS.filter(p => p.label === 'CONTENDER').map(p => <GradeCard key={p.id} player={p} />)}
            <Text style={styles.sectionHeader}>⚠️ CONDITIONAL</Text>
            {SAMPLE_PLAYERS.filter(p => p.label === 'CONDITIONAL').map(p => <GradeCard key={p.id} player={p} />)}
            <Text style={styles.sectionHeader}>❌ ELIMINATED / DNP</Text>
            {SAMPLE_PLAYERS.filter(p => p.label === 'ELIMINATED').map(p => <GradeCard key={p.id} player={p} />)}
          </View>
        )}

        {/* PHASE 3 — FINAL CLEARANCE */}
        {activePhase === 2 && (
          <View>
            <Text style={styles.sectionHeader}>✅ P3 VERDICTS — FINAL CLEARANCE</Text>
            {SAMPLE_PLAYERS.sort((a, b) => {
              const order = { DEPLOY: 0, REFORMAT: 1 }
              const aO = order[a.phase3.split(' ')[0]] ?? 2
              const bO = order[b.phase3.split(' ')[0]] ?? 2
              return aO - bO
            }).map(p => <ClearanceCard key={p.id} player={p} />)}
            <View style={styles.p3Legend}>
              <Text style={styles.legendTitle}>P3 VERDICT KEY</Text>
              <Text style={styles.legendItem}>✅ DEPLOY — Place at PP or Flex as Phase 2 determined</Text>
              <Text style={styles.legendItem}>🔄 REFORMAT — Switch format (1H, Flex, re-confirm)</Text>
              <Text style={styles.legendItem}>❌ ELIMINATE — Do not deploy regardless of P2 grade</Text>
            </View>
          </View>
        )}

        {/* SLIP BOARD */}
        {activePhase === 3 && (
          <View>
            <View style={styles.slipHeader}>
              <Text style={styles.sectionHeader}>🎯 SLIP BOARD — LOCKED PLAYS</Text>
              <Text style={styles.slipNote}>All system logic applied. Ranked by grade descending.</Text>
            </View>
            {SLIP_BOARD.map((p, i) => (
              <View key={p.id}>
                <Text style={styles.slipRank}>#{i + 1} {i === 0 || i === 1 ? '— PP ANCHOR' : ''}</Text>
                <SlipCard player={p} />
              </View>
            ))}
            <View style={styles.slipSummary}>
              <Text style={styles.slipSummaryTitle}>RECOMMENDED SLIP</Text>
              <Text style={styles.slipSummaryLine}>Primary: 2-Man PP — Top 2 anchors</Text>
              <Text style={styles.slipSummaryLine}>Secondary: 3-Man PP — Top 3</Text>
              <Text style={styles.slipSummaryLine}>Lotto: 4-Pick Flex — All advances</Text>
              <Text style={[styles.slipSummaryLine, { color: theme.colors.success, marginTop: 8 }]}>
                "All system logic has been applied."
              </Text>
            </View>
          </View>
        )}

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  systemBanner: {
    backgroundColor: theme.colors.primary + '22',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.primary + '44',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  bannerText: { color: theme.colors.primary, fontSize: 11, textAlign: 'center' },
  phaseTabRow: { flexDirection: 'row', backgroundColor: theme.colors.surface, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  phaseTab: { flex: 1, paddingVertical: 8, alignItems: 'center' },
  phaseTabActive: { borderBottomWidth: 2, borderBottomColor: theme.colors.primary },
  phaseTabText: { color: theme.colors.textMuted, fontSize: 10, textAlign: 'center', fontWeight: '600' },
  phaseTabTextActive: { color: theme.colors.primary },
  scroll: { flex: 1, paddingHorizontal: 12, paddingTop: 8 },
  sectionHeader: { color: theme.colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 1, marginTop: 16, marginBottom: 8, textTransform: 'uppercase' },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  cardRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: 4 },
  gameTitle: { color: theme.colors.text, fontSize: 16, fontWeight: '700' },
  gameOu: { color: theme.colors.textMuted, fontSize: 13 },
  spreadText: { color: theme.colors.textMuted, fontSize: 12 },
  armyText: { color: theme.colors.textMuted, fontSize: 12 },
  paceTag: { color: theme.colors.primary, fontSize: 12, fontWeight: '600' },
  badge: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, marginTop: 4 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  playerName: { color: theme.colors.text, fontSize: 15, fontWeight: '700' },
  playerSub: { color: theme.colors.textMuted, fontSize: 12, marginTop: 2 },
  metaText: { color: theme.colors.textMuted, fontSize: 12 },
  metaVal: { color: theme.colors.text, fontWeight: '600' },
  gradeCircle: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  gradeNumber: { fontSize: 16, fontWeight: '900' },
  gradeBadge: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start', marginTop: 6 },
  gradeBadgeText: { fontSize: 11, fontWeight: '700' },
  pfRow: { flexDirection: 'row', marginTop: 10, backgroundColor: theme.colors.surface, borderRadius: 8, padding: 8 },
  pfStat: { flex: 1, alignItems: 'center' },
  pfLabel: { color: theme.colors.textMuted, fontSize: 10, fontWeight: '600' },
  pfVal: { color: theme.colors.text, fontSize: 14, fontWeight: '700', marginTop: 2 },
  verdictBadge: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  verdictText: { fontSize: 12, fontWeight: '700' },
  p3Legend: { backgroundColor: theme.colors.surface, borderRadius: 12, padding: 14, marginTop: 8 },
  legendTitle: { color: theme.colors.primary, fontSize: 12, fontWeight: '700', marginBottom: 8 },
  legendItem: { color: theme.colors.textMuted, fontSize: 12, marginBottom: 4 },
  slipHeader: { marginBottom: 4 },
  slipNote: { color: theme.colors.textMuted, fontSize: 11, marginBottom: 8 },
  slipRank: { color: theme.colors.primary, fontSize: 12, fontWeight: '700', marginBottom: 2 },
  slipProp: { color: theme.colors.text, fontSize: 13, fontWeight: '600' },
  armyTag: { color: theme.colors.textMuted, fontSize: 12 },
  slipSummary: { backgroundColor: theme.colors.surface, borderRadius: 12, padding: 16, marginTop: 12, borderWidth: 1, borderColor: theme.colors.primary + '44' },
  slipSummaryTitle: { color: theme.colors.primary, fontWeight: '700', fontSize: 13, marginBottom: 8 },
  slipSummaryLine: { color: theme.colors.text, fontSize: 13, marginBottom: 4 },
})
