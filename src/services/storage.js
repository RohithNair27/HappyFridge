import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEY } from '../constants';

const KEY = STORAGE_KEY;

export async function loadProducts() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

export async function saveProducts(products) {
  await AsyncStorage.setItem(KEY, JSON.stringify(products));
}

export async function appendProduct(product) {
  const existing = await loadProducts() ?? [];
  const updated = [...existing, product];
  await saveProducts(updated);
  return updated;
}

export async function updateProduct(updatedProduct) {
  const existing = await loadProducts() ?? [];
  const updated = existing.map(p => p.id === updatedProduct.id ? updatedProduct : p);
  await saveProducts(updated);
  return updated;
}

export async function deleteProduct(id) {
  const existing = await loadProducts() ?? [];
  const updated = existing.filter(p => p.id !== id);
  await saveProducts(updated);
  return updated;
}
