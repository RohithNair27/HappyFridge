import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { APP_NAME } from '../constants';

const PRIMARY = '#ec5b13';
const { width } = Dimensions.get('window');

export default function Onboarding1Screen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      {/* Skip */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.replace('Products')} hitSlop={8}>
          <Text style={styles.skip}>SKIP</Text>
        </TouchableOpacity>
      </View>

      {/* Hero area — no image, just a decorative circle */}
      <View style={styles.heroArea}>
        <View style={styles.circle}>
          {/* <Text style={styles.emoji}>🥦🥕🍎</Text>
          <Text style={styles.emojiRow}>🧅🍋🥑</Text> */}
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.heading}>Welcome to {APP_NAME}</Text>
        <Text style={styles.sub}>
          Easily store and manage data for all your fruits and vegetables in one place.
        </Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        {/* Dots */}
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Onboarding2')}
          activeOpacity={0.9}>
          <Text style={styles.btnText}>Next  →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: PRIMARY,
  },
  topBar: {
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  skip: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 1,
    opacity: 0.85,
  },
  heroArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: width * 0.72,
    height: width * 0.72,
    borderRadius: (width * 0.72) / 2,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  emoji: {
    fontSize: 52,
    letterSpacing: 6,
  },
  emojiRow: {
    fontSize: 52,
    letterSpacing: 6,
  },
  content: {
    paddingHorizontal: 32,
    paddingBottom: 24,
    alignItems: 'center',
  },
  heading: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 12,
  },
  sub: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: 'center',
    gap: 24,
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#fff',
  },
  btn: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnText: {
    color: PRIMARY,
    fontSize: 16,
    fontWeight: '700',
  },
});
