import React, { useEffect, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ActivityIndicator,
} from 'react-native';
import { Camera, useCameraDevice, useCodeScanner } from 'react-native-vision-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchProductByBarcode } from '../services/foodApi';

const PRIMARY = '#ec5b13';
const FINDER = 240;
const CORNER = 24;
const BORDER = 3;

export default function BarcodeScannerScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [statusText, setStatusText] = useState('Point at a barcode or QR code');

  const device = useCameraDevice('back');

  useEffect(() => {
    Camera.requestCameraPermission().then(status => {
      setHasPermission(status === 'granted');
    });
  }, []);

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13', 'ean-8', 'code-128', 'code-39', 'upc-a', 'upc-e'],
    onCodeScanned: codes => {
      if (scanned || fetching || codes.length === 0) return;
      const value = codes[0].value ?? '';
      if (!value) return;

      setScanned(true);
      setFetching(true);
      setStatusText('Looking up product…');
      console.log('[BarcodeScanner] scanned:', value);

      fetchProductByBarcode(value)
        .then(data => {
          console.log('[BarcodeScanner] fetched:', data);
          navigation.replace('AddProduct', { barcode: value, prefill: data });
        })
        .catch(e => {
          console.warn('[BarcodeScanner] lookup failed:', e.message);
          // Still go to AddProduct with just the barcode — user can fill rest manually
          navigation.replace('AddProduct', { barcode: value });
        })
        .finally(() => setFetching(false));
    },
  });

  if (!hasPermission) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.permText}>Camera permission is required.</Text>
        <TouchableOpacity
          style={styles.permBtn}
          onPress={() => Camera.requestCameraPermission().then(s => setHasPermission(s === 'granted'))}>
          <Text style={styles.permBtnText}>Grant Permission</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 12 }}>
          <Text style={styles.cancelLink}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (!device) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator color={PRIMARY} size="large" />
        <Text style={[styles.permText, { marginTop: 12 }]}>Looking for camera…</Text>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.root}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={!scanned}
        codeScanner={codeScanner}
      />

      {/* Dark overlay */}
      <View style={styles.overlay}>
        <SafeAreaView edges={['top']}>
          <View style={styles.topBar}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn} hitSlop={8}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.topTitle}>Scan Barcode</Text>
            <View style={{ width: 36 }} />
          </View>
        </SafeAreaView>

        <View style={styles.finderWrapper}>
          <View style={styles.finder}>
            <View style={[styles.corner, styles.tl]} />
            <View style={[styles.corner, styles.tr]} />
            <View style={[styles.corner, styles.bl]} />
            <View style={[styles.corner, styles.br]} />
          </View>

          {/* Status / loader below finder */}
          <View style={styles.statusRow}>
            {fetching && <ActivityIndicator color="#fff" size="small" style={{ marginRight: 8 }} />}
            <Text style={styles.hint}>{statusText}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  centered: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#fff', padding: 32,
  },
  permText: { fontSize: 15, color: '#374151', textAlign: 'center', marginBottom: 16 },
  permBtn: { backgroundColor: PRIMARY, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 10 },
  permBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  cancelLink: { color: PRIMARY, fontWeight: '600', fontSize: 14 },
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  closeBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  closeText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  topTitle: { color: '#fff', fontSize: 17, fontWeight: '700' },
  finderWrapper: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20 },
  finder: { width: FINDER, height: FINDER, backgroundColor: 'transparent' },
  statusRow: { flexDirection: 'row', alignItems: 'center' },
  hint: { color: 'rgba(255,255,255,0.85)', fontSize: 13, textAlign: 'center' },
  corner: { position: 'absolute', width: CORNER, height: CORNER, borderColor: PRIMARY },
  tl: { top: 0, left: 0, borderTopWidth: BORDER, borderLeftWidth: BORDER, borderTopLeftRadius: 4 },
  tr: { top: 0, right: 0, borderTopWidth: BORDER, borderRightWidth: BORDER, borderTopRightRadius: 4 },
  bl: { bottom: 0, left: 0, borderBottomWidth: BORDER, borderLeftWidth: BORDER, borderBottomLeftRadius: 4 },
  br: { bottom: 0, right: 0, borderBottomWidth: BORDER, borderRightWidth: BORDER, borderBottomRightRadius: 4 },
});
