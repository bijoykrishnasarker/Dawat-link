import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

export async function readStoredJson<T>(key: string): Promise<T | null> {
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function writeStoredJson(key: string, value: unknown): Promise<void> {
  try {
    const serialized = JSON.stringify(value);
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.localStorage.setItem(key, serialized);
      return;
    }
    await AsyncStorage.setItem(key, serialized);
  } catch {
    // Ignore storage quota or serialization errors so the UI never crashes.
  }
}

export async function removeStoredKey(key: string): Promise<void> {
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.localStorage.removeItem(key);
      return;
    }
    await AsyncStorage.removeItem(key);
  } catch {
    // Ignore storage errors.
  }
}
