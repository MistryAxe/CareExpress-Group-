import React, { createContext, useState } from 'react';

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState('light'); // can toggle between light/dark
  const [notification, setNotification] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null); // for map/autocomplete

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <GlobalContext.Provider
      value={{
        isLoading,
        setIsLoading,
        theme,
        toggleTheme,
        notification,
        showNotification,
        selectedLocation,
        setSelectedLocation,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
