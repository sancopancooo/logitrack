import { useState, useEffect } from 'react';

/**
 * LocalStorage ile senkronize state yönetimi sağlayan özel hook.
 * @param {string} key LocalStorage anahtarı
 * @param {*} initialValue İlk değer (kayıt yoksa kullanılır)
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('LocalStorage okuma hatası:', error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error('LocalStorage yazma hatası:', error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
