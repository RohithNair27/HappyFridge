import React, { useState, useEffect, useCallback } from 'react';
import {
  View, FlatList, StyleSheet, TouchableOpacity,
  Text, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import FilterRow from '../components/FilterRow';
import AddButton from '../components/AddButton';
import QrIcon from '../components/QrIcon';
import { loadProducts } from '../services/storage';
import { APP_NAME } from '../constants';

function expirySort(expDate) {
  if (!expDate) return Infinity;
  const [mm, yy] = expDate.split('/');
  const month = parseInt(mm, 10);
  const year = parseInt(yy, 10) + 2000;
  if (isNaN(month) || isNaN(year)) return Infinity;
  return year * 100 + month;
}

export default function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loadingDb, setLoadingDb] = useState(true);

  const fetchFromStorage = useCallback(async () => {
    setLoadingDb(true);
    try {
      const stored = await loadProducts();
      setProducts(stored ?? []);
    } catch (e) {
      console.error('[Storage] load error:', e);
      setProducts([]);
    } finally {
      setLoadingDb(false);
    }
  }, []);

  useEffect(() => { fetchFromStorage(); }, [fetchFromStorage]);

  useFocusEffect(useCallback(() => { fetchFromStorage(); }, [fetchFromStorage]));

  const filtered = products
    .filter(p => {
      const matchSearch = !search.trim() || p.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === 'All' || p.category === category;
      return matchSearch && matchCat;
    })
    .sort((a, b) => expirySort(a.expDate) - expirySort(b.expDate));

  if (loadingDb) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#ec5b13" />
          <Text style={styles.loaderText}>Loading products…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>{APP_NAME}</Text>
        <TouchableOpacity hitSlop={8} onPress={() => navigation.navigate('BarcodeScanner')}>
          <QrIcon size={22} color="#111827" />
        </TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <SearchBar value={search} onChangeText={setSearch} />
        <FilterRow
          category={category}
          onCategoryChange={setCategory}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('AddProduct', { existing: item })}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyTitle}>No products yet</Text>
            <Text style={styles.emptySubtitle}>Tap + to add your first product</Text>
          </View>
        }
      />

      <AddButton onPress={() => navigation.navigate('AddProduct')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  loader: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  loaderText: { fontSize: 14, color: '#6B7280' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16,
  },
  headerIcon: { fontSize: 20, color: '#111827' },
  title: { fontSize: 18, fontWeight: '700', color: '#111827', flex: 1 },
  controls: { paddingHorizontal: 24, paddingBottom: 8 },
  list: { paddingHorizontal: 24, paddingBottom: 100, flexGrow: 1 },
  empty: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingTop: 80, gap: 8,
  },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  emptySubtitle: { fontSize: 13, color: '#6B7280' },
});
