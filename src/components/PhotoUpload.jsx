import React from 'react';
import {
  View, Text, TouchableOpacity, Image, StyleSheet,
  ActionSheetIOS, Alert, Platform,
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { FALLBACK_EMOJIS } from '../constants';

export function getFallbackEmoji(id) {
  if (!id) return '📦';
  const index = id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return FALLBACK_EMOJIS[index % FALLBACK_EMOJIS.length];
}

export default function PhotoUpload({ uri, onPhotoTaken, onScannerPress }) {
  const openCamera = () => {
    launchCamera(
      { mediaType: 'photo', quality: 0.7, saveToPhotos: false },
      response => {
        if (response.didCancel || response.errorCode) return;
        const asset = response.assets?.[0];
        if (asset?.uri) onPhotoTaken?.(asset.uri);
      },
    );
  };

  const handlePress = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Cancel', '📷  Take Photo', '⬛  Scan Barcode'],
          cancelButtonIndex: 0,
        },
        index => {
          if (index === 1) openCamera();
          if (index === 2) onScannerPress?.();
        },
      );
    } else {
      Alert.alert('Add Photo', 'Choose an option', [
        { text: '📷  Take Photo', onPress: openCamera },
        { text: '⬛  Scan Barcode', onPress: onScannerPress },
        { text: 'Cancel', style: 'cancel' },
      ]);
    }
  };

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity style={styles.box} onPress={handlePress} activeOpacity={0.8}>
        {uri ? (
          <Image source={{ uri }} style={styles.preview} resizeMode="cover" />
        ) : (
          <>
            <Text style={styles.icon}>📷</Text>
            <Text style={styles.text}>Add Photo</Text>
          </>
        )}
      </TouchableOpacity>
      <Text style={styles.hint}>Tap to take a photo or scan a barcode</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', paddingVertical: 24 },
  box: {
    width: 128, height: 128, borderRadius: 16,
    backgroundColor: '#F1F5F9', borderWidth: 2,
    borderStyle: 'dashed', borderColor: '#CBD5E1',
    alignItems: 'center', justifyContent: 'center',
    gap: 6, overflow: 'hidden',
  },
  preview: { width: '100%', height: '100%' },
  icon: { fontSize: 28 },
  text: { fontSize: 12, fontWeight: '500', color: '#94A3B8' },
  hint: { marginTop: 10, fontSize: 11, color: '#94A3B8' },
});
