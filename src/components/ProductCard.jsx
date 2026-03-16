import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { getFallbackEmoji } from './PhotoUpload';

const COLORS = {
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  statusActive: '#10B981',
  border: '#F3F4F6',
  expiredWarning: '#F59E0B',
};

export default function ProductCard({ product, onPress }) {
  const isExpiredOrWarning = product.expDateWarning;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.row}>
        <View style={styles.imageContainer}>
          {product.image ? (
            <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
          ) : (
            <Text style={styles.fallbackEmoji}>{getFallbackEmoji(product.id)}</Text>
          )}
        </View>

        <View style={styles.info}>
          <View style={styles.topRow}>
            <View style={styles.nameBlock}>
              <Text style={styles.name} numberOfLines={1}>
                {product.name}
              </Text>
              {!!product.brand && (
                <Text style={styles.brand}>{product.brand}</Text>
              )}
            </View>

            <View style={styles.priceBlock}>
              <Text style={styles.price}>${product.price}</Text>
              <Text style={styles.status}>{product.status}</Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>
              Stock: <Text style={styles.metaValue}>{product.stock}</Text>
            </Text>
            <Text style={styles.metaLabel}>
              Exp:{' '}
              <Text style={[
                styles.metaValue,
                isExpiredOrWarning && styles.expiredText,
                isExpiredOrWarning && styles.expiredUnderline,
              ]}>
                {product.expDate}
              </Text>
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  imageContainer: { width: 48, height: 48, backgroundColor: '#F1F5F9', borderRadius: 8, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%', borderRadius: 8 },
  fallbackEmoji: { fontSize: 28 },
  info: { flex: 1, marginLeft: 12 },
  topRow: { flexDirection: 'row', alignItems: 'flex-start' },
  nameBlock: { flex: 1 },
  name: {
    fontSize: 13, fontWeight: '800',
    color: COLORS.textPrimary, textTransform: 'uppercase', lineHeight: 18,
  },
  brand: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  priceBlock: { alignItems: 'flex-end', marginLeft: 8 },
  price: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary },
  status: { fontSize: 10, fontWeight: '700', color: COLORS.statusActive, marginTop: 2 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  metaLabel: {
    fontSize: 10, color: COLORS.textSecondary,
    textTransform: 'uppercase', letterSpacing: 0.5,
  },
  metaValue: { color: COLORS.textPrimary, fontWeight: '700' },
  expiredText: { color: COLORS.expiredWarning },
  expiredUnderline: { textDecorationLine: 'underline' },
});
