import React, { useState, useEffect } from 'react';
import {
  ThemeOption,
  ThemeSwitcherContainer
} from './style.ThemeSwitcher'
import { useTheme } from '../Context';

const ThemeSwitcher: React.FC = () => {
  const { currentTheme, changeTheme, themes } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Автоматическое скрытие через 3 секунды
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isHovered) {
        setIsVisible(false);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [isHovered]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    setIsVisible(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <ThemeSwitcherContainer
      $visible={isVisible}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {themes.map((theme) => (
        <ThemeOption
          key={theme.name}
          aria-label={theme.name}
          $color={theme.colors.primary}
          $active={currentTheme === theme.name}
          onClick={() => changeTheme(theme.name)}
          title={theme.name.charAt(0).toUpperCase() + theme.name.slice(1)}
        />
      ))}
    </ThemeSwitcherContainer>
  );
};


export default ThemeSwitcher;