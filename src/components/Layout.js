import React from 'react';
import ThemeButton from './ThemeButton';
import { useTheme } from '../context/ThemeContext';

function Layout({ title, children }) {
  const { theme } = useTheme();
  return (
    <div className={`page ${theme}`}>
      <div className="App">
        <h1>{title}</h1>
        <ThemeButton />
        {children}
      </div>
    </div>
  );
}

export default Layout;
