import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  Modal, FlatList, Pressable,
} from 'react-native';
import { FILTER_CATEGORIES } from '../constants';

const CATEGORIES = FILTER_CATEGORIES;

export default function FilterRow({ category, onCategoryChange }) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity style={styles.filter} onPress={() => setOpen(true)}>
        <Text style={styles.label}>
          Category: <Text style={styles.value}>{category}</Text>
        </Text>
        <Text style={styles.chevron}>▾</Text>
      </TouchableOpacity>

      {/* Dropdown modal */}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Select Category</Text>
            <FlatList
              data={CATEGORIES}
              keyExtractor={item => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.option, item === category && styles.optionActive]}
                  onPress={() => { onCategoryChange?.(item); setOpen(false); }}>
                  <Text style={[styles.optionText, item === category && styles.optionTextActive]}>
                    {item}
                  </Text>
                  {item === category && <Text style={styles.check}>✓</Text>}
                </TouchableOpacity>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 12 },
  filter: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' },
  label: { fontSize: 12, color: '#6B7280', fontWeight: '500' },
  value: { color: '#111827', fontWeight: '700' },
  chevron: { fontSize: 12, color: '#6B7280', marginLeft: 2 },

  backdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
    paddingBottom: 32,
    paddingHorizontal: 16,
    maxHeight: 400,
  },
  sheetTitle: {
    fontSize: 14, fontWeight: '700', color: '#111827',
    marginBottom: 12, textAlign: 'center',
  },
  option: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F1F5F9',
  },
  optionActive: { backgroundColor: 'rgba(236,91,19,0.05)', borderRadius: 8, paddingHorizontal: 8 },
  optionText: { fontSize: 15, color: '#374151' },
  optionTextActive: { color: '#ec5b13', fontWeight: '700' },
  check: { color: '#ec5b13', fontSize: 16, fontWeight: '700' },
});
