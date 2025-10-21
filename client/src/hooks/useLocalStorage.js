import { useState, useEffect, useCallback, useRef } from 'react';

const useLocalStorage = (key, initialValue = null) => {
  // Get real initial value from localStorage only once
  const initialValueRef = useRef(initialValue);
  
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') return initialValueRef.current;
    
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValueRef.current;
    } 
    catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValueRef.current;
    }
  });

  const [isReady, setIsReady] = useState(false);

  // Load from localStorage when component mounts
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        setStoredValue(JSON.parse(item));
      }
    } 
    catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
    } 
    finally {
      setIsReady(true);
    }
  }, [key]);

  // Save to localStorage
  const setValue = useCallback((value) => {
    if (typeof window === 'undefined') return;
    
    try {
      // Allow function updates (like useState)
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Stringify with error handling
      const stringifiedValue = JSON.stringify(valueToStore);
      
      window.localStorage.setItem(key, stringifiedValue);
      setStoredValue(valueToStore);
    } 
    catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  // Remove from localStorage
  const removeValue = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValueRef.current);
    } 
    catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }, [key]);

  // Clear all localStorage (optional utility)
  const clearAll = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    try {
      window.localStorage.clear();
      setStoredValue(initialValueRef.current);
    } 
    catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }, []);

  return [storedValue, setValue, removeValue, clearAll, { isReady }];
};

// Export for easy import
export { useLocalStorage };
export default useLocalStorage;