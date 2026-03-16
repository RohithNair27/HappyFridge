import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { APP_NAME } from '../constants';

const PRIMARY = '#ec5b13';

const FEATURES = [
  {
    icon: '📊',
    title: 'Real-time stock tracking',
    desc: 'Monitor your inventory levels instantly as they change.',
  },
  {
    icon: '📷',
    title: 'QR code scanning',
    desc: 'Quickly lookup items by scanning their unique QR codes.',
  },
  {
    icon: '🔔',
    title: 'Expiry date alerts',
    desc: 'Get notified before your products reach their expiration.',
  },
];

function FeatureCard({ icon, title, desc }) {
  return (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <Text style={styles.iconEmoji}>{icon}</Text>
      </View>
      <View style={styles.cardText}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDesc}>{desc}</Text>
      </View>
    </View>
  );
}

export default function Onboarding2Screen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.appName}>{APP_NAME}</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Progress */}
      <View style={styles.progressSection}>
        <View style={styles.progressRow}>
          {/* <Text style={styles.progressLabel}>Onboarding</Text> */}
          {/* <Text style={styles.progressCount}>2 of 3</Text> */}
        </View>
        {/* <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '66%' }]} />
        </View> */}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {/* Heading */}
        <View style={styles.header}>
          <Text style={styles.heading}>What does the app do?</Text>
          <Text style={styles.sub}>
            Simplify your inventory management with our powerful tools.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          {FEATURES.map(f => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </View>

        {/* Dots */}
        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.replace('Products')}
          activeOpacity={0.9}>
          <Text style={styles.btnText}>Get Started  ›</Text>
        </TouchableOpacity>
       
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backIcon: {
    fontSize: 22,
    color: PRIMARY,
    fontWeight: '600',
  },
  appName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  progressSection: {
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 4,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#475569',
  },
  progressCount: {
    fontSize: 13,
    fontWeight: '700',
    color: PRIMARY,
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(236,91,19,0.12)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: PRIMARY,
  },
  scroll: {
    paddingBottom: 16,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 8,
    alignItems: 'center',
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 34,
  },
  sub: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    paddingHorizontal: 16,
  },
  features: {
    paddingHorizontal: 16,
    paddingTop: 20,
    gap: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: 'rgba(236,91,19,0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(236,91,19,0.1)',
    padding: 14,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 10,
    // backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  iconEmoji: {
    fontSize: 24,
  },
  cardText: {
    flex: 1,
    gap: 3,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 20,
  },
  cardDesc: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 20,
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(236,91,19,0.25)',
  },
  dotActive: {
    width: 28,
    backgroundColor: PRIMARY,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    backgroundColor: '#FAFAFA',
    gap: 12,
  },
  btn: {
    backgroundColor: PRIMARY,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  btnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  signInText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#94A3B8',
  },
  signInLink: {
    color: PRIMARY,
    fontWeight: '600',
  },
});
