import React, { createContext, useState, useContext, useEffect, } from 'react';
import type { ReactNode } from 'react';

export type ThemeName = 'black' | 'purple' | 'pink';

// Типы для цветов темы
interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
}

// Типы для темы
interface Theme {
  name: ThemeName;
  colors: ThemeColors;
}

// Типы для контекста
interface ThemeContextType {
  currentTheme: ThemeName;
  changeTheme: (theme: ThemeName) => void;
  themes: Theme[];
  getCurrentThemeColors: () => ThemeColors;
}

// Создаем контекст
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Все доступные темы
const themesData: Theme[] = [
  {
    name: 'black',
    colors: {
      primary: '#000000',
      secondary: '#333333',
      background: 'linear-gradient(135deg, #0a0a0a, #1a1a2e)'
    }
  },
  {
    name: 'purple',
    colors: {
      primary: '#667eea',
      secondary: '#764ba2',
      background: 'linear-gradient(135deg, #0a0a0a, #1a1a2e)'
    }
  },
  {
    name: 'pink',
    colors: {
      primary: '#f093fb',
      secondary: '#f5576c',
      background: 'linear-gradient(135deg, #0a0a0a, #1a1a2e)'
    }
  }
];

// Хук для использования темы
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Провайдер темы
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // Инициализируем состояние с помощью useState
  const [currentTheme, setCurrentTheme] = useState<ThemeName>('purple');

  // Загрузка сохраненной темы
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      // Проверяем, что сохраненная тема валидна
      const isValidTheme = (theme: string): theme is ThemeName => {
        return themesData.some(t => t.name === theme);
      };
      
      if (isValidTheme(savedTheme)) {
        setCurrentTheme(savedTheme);
      }
    }
  }, []);

  // Изменение темы
  const changeTheme = (theme: ThemeName) => {
    setCurrentTheme(theme);
    localStorage.setItem('theme', theme);
  };

  // Получение цветов текущей темы
  const getCurrentThemeColors = (): ThemeColors => {
    const theme = themesData.find(t => t.name === currentTheme);
    return theme ? theme.colors : themesData[1].colors; // По умолчанию фиолетовая
  };

  // Значение контекста
  const contextValue: ThemeContextType = {
    currentTheme,
    changeTheme,
    themes: themesData,
    getCurrentThemeColors
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};