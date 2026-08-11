import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [activeTheme, setActiveTheme] = useState(localStorage.getItem('ekrida_theme') || 'neon_violet');

  const changeTheme = (themeName) => {
    setActiveTheme(themeName);
    localStorage.setItem('ekrida_theme', themeName);
  };

  return (
    <ThemeContext.Provider value={{ activeTheme, changeTheme }}>
      <div className={`theme-${activeTheme}`}>{children}</div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
