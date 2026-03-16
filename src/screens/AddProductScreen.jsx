import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import PhotoUpload from '../components/PhotoUpload';
import CategoryPicker from '../components/CategoryPicker';
import StockStepper from '../components/StockStepper';
import { fetchProductByBarcode } from '../services/foodApi';
import {
  appendProduct,
  updateProduct,
  deleteProduct,
} from '../services/storage';

const PRIMARY = '#ec5b13';

export default function AddProductScreen({ navigation, route }) {
  const scannedBarcode = route?.params?.barcode ?? '';
  const prefill = route?.params?.prefill ?? null;
  const existing = route?.params?.existing ?? null;
  const isEdit = !!existing;

  const [photoUri, setPhotoUri] = useState(
    existing?.image ?? prefill?.imageUrl ?? null,
  );
  const [name, setName] = useState(existing?.name ?? prefill?.name ?? '');
  const [brand, setBrand] = useState(existing?.brand ?? prefill?.brand ?? '');
  const [category, setCategory] = useState(existing?.category ?? 'Milk');
  const [barcode, setBarcode] = useState(existing?.id ?? scannedBarcode);
  const [stock, setStock] = useState(existing?.stock ?? 0);
  const [price, setPrice] = useState(existing?.price ?? prefill?.price ?? '');
  const [fetching, setFetching] = useState(false);
  const [fetchError, setFetchError] = useState('');

  const parseExpiry = str => {
    if (!str) return new Date();
    const [mm, yy] = str.split('/');
    const d = new Date();
    d.setFullYear(2000 + parseInt(yy || '0', 10));
    d.setMonth(parseInt(mm || '1', 10) - 1);
    return d;
  };
  const formatExpiry = date =>
    `${String(date.getMonth() + 1).padStart(2, '0')}/${String(
      date.getFullYear(),
    ).slice(-2)}`;

  const [expiry, setExpiry] = useState(existing?.expDate ?? '');
  const [expiryDate, setExpiryDate] = useState(parseExpiry(existing?.expDate));
  const [showDatePicker, setShowDatePicker] = useState(false);

  console.log(expiryDate);

  async function lookupBarcode(code) {
    if (!code.trim()) return;
    setFetching(true);
    setFetchError('');
    try {
      const data = await fetchProductByBarcode(code.trim());
      if (data.name) setName(data.name);
      if (data.brand) setBrand(data.brand);
      if (data.imageUrl) setPhotoUri(data.imageUrl);
      if (data.price) setPrice(data.price);
    } catch (e) {
      setFetchError('Product not found in database.');
    } finally {
      setFetching(false);
    }
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete Product',
      `Remove "${name || 'this product'}" from your fridge?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteProduct(existing.id);
              navigation.goBack();
            } catch (e) {
              console.error('[AddProduct] delete error:', e);
            }
          },
        },
      ],
    );
  };

  const handleSave = async () => {
    if (!expiry.trim()) {
      Alert.alert('Required', 'Please select an expiry date.');
      return;
    }
    if (!stock || stock < 1) {
      Alert.alert('Required', 'Stock level must be at least 1.');
      return;
    }
    try {
      const product = {
        id: existing?.id ?? (barcode || String(Date.now())),
        name,
        brand,
        category,
        image: photoUri ?? '',
        price,
        stock,
        expDate: expiry,
        expDateWarning: false,
        status: 'Active',
      };
      if (isEdit) {
        await updateProduct(product);
      } else {
        await appendProduct(product);
      }
      navigation.goBack();
    } catch (e) {
      console.error('[AddProduct] save error:', e);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Text style={styles.headerIcon}></Text>
        </TouchableOpacity>
        {/* <Text style={styles.title}>{isEdit ? 'Edit Product' : 'Add New Product'}</Text> */}
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Text style={styles.headerIcon}>✕</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {fetching && (
            <View style={styles.fetchBanner}>
              <ActivityIndicator color={PRIMARY} size="small" />
              <Text style={styles.fetchBannerText}>Looking up product…</Text>
            </View>
          )}

          {!!fetchError && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>⚠ {fetchError}</Text>
            </View>
          )}

          <PhotoUpload
            uri={photoUri}
            onPhotoTaken={uri => setPhotoUri(uri)}
            onScannerPress={() => navigation.navigate('BarcodeScanner')}
          />

          <View style={styles.fields}>
            <View style={styles.field}>
              <Text style={styles.label}>Product Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Organic Almond Milk"
                placeholderTextColor="#94A3B8"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Brand</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Simply Asia"
                placeholderTextColor="#94A3B8"
                value={brand}
                onChangeText={setBrand}
              />
            </View>

            <CategoryPicker selected={category} onSelect={setCategory} />

            <View style={styles.field}>
              <Text style={styles.label}>ID / Barcode</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  placeholder="Scan or enter ID"
                  placeholderTextColor="#94A3B8"
                  value={barcode}
                  onChangeText={setBarcode}
                  onSubmitEditing={() => lookupBarcode(barcode)}
                  returnKeyType="search"
                />
                <TouchableOpacity
                  style={styles.scanBtn}
                  hitSlop={8}
                  onPress={() => lookupBarcode(barcode)}
                >
                  <Text style={styles.scanIcon}>🔍</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.twoCol}>
              <StockStepper value={stock} onChange={setStock} />
              <View style={[styles.field, { flex: 1 }]}>
                <Text style={styles.label}>Expiry Date</Text>
                <View style={{ height: 48 }}>
                  <DateTimePicker
                    value={expiryDate}
                    mode="date"
                    display="compact"
                    minimumDate={new Date()}
                    onChange={(event, selected) => {
                      if (selected) {
                        setExpiryDate(selected);
                        setExpiry(formatExpiry(selected));
                      }
                    }}
                  />
                </View>
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Price</Text>
              <View style={styles.inputRow}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={[styles.input, { flex: 1, paddingLeft: 28 }]}
                  placeholder="0.00"
                  placeholderTextColor="#94A3B8"
                  value={price}
                  onChangeText={setPrice}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          {isEdit && (
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={handleDelete}
              activeOpacity={0.9}
            >
              <Text style={styles.deleteBtnText}>🗑 Delete Product</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.saveBtn, fetching && { opacity: 0.6 }]}
            onPress={handleSave}
            disabled={fetching}
            activeOpacity={0.9}
          >
            <Text style={styles.saveBtnText}>
              {isEdit ? '✏️  Update Product' : '💾  Save Product'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerIcon: { fontSize: 18, color: '#475569' },
  title: { fontSize: 17, fontWeight: '700', color: '#111827' },
  cancelText: { fontSize: 13, fontWeight: '700', color: PRIMARY },
  fetchBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(236,91,19,0.08)',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  fetchBannerText: { fontSize: 13, color: PRIMARY, fontWeight: '500' },
  errorBanner: {
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  errorBannerText: { fontSize: 13, color: '#DC2626' },
  scroll: { paddingBottom: 16 },
  fields: { paddingHorizontal: 16, gap: 20 },
  field: { gap: 8 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginLeft: 4 },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#111827',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  scanBtn: { position: 'absolute', right: 12 },
  scanIcon: { fontSize: 18 },
  currencySymbol: {
    position: 'absolute',
    left: 14,
    fontSize: 15,
    fontWeight: '700',
    color: '#94A3B8',
    zIndex: 1,
  },
  twoCol: { flexDirection: 'row', gap: 12 },
  dateBtn: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateBtnText: { fontSize: 14, color: '#111827' },
  dateBtnPlaceholder: { fontSize: 14, color: '#94A3B8' },
  dateIcon: { fontSize: 16 },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    backgroundColor: '#fff',
  },
  deleteBtn: {
    borderWidth: 1,
    borderColor: '#EF4444',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  deleteBtnText: { color: '#EF4444', fontSize: 15, fontWeight: '700' },
  saveBtn: {
    backgroundColor: PRIMARY,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
