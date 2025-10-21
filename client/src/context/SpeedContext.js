import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// EXPORT Context
export const SpeedContext = createContext();

export function SpeedProvider({ children }) {
  // Default 0.75 (positive = downward scroll)
  const [speed, setSpeed] = useLocalStorage('scrollSpeed', 0.75);
  
  return (
    <SpeedContext.Provider value={{ speed, setSpeed }}>
      {children}
    </SpeedContext.Provider>
  );
}

export function useSpeed() {
  const context = useContext(SpeedContext);
  if (!context) {
    throw new Error('useSpeed must be used within SpeedProvider');
  }
  return context;
}