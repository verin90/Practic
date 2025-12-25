import styled from 'styled-components';


interface ThemeSwitcherContainerProps {
  $visible: boolean;
}

export const ThemeSwitcherContainer = styled.div<ThemeSwitcherContainerProps>`
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 
    0 4px 20px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(255, 255, 255, 0.02) inset;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) => ($visible ? 'translateY(0)' : 'translateY(10px)')};
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  pointer-events: ${({ $visible }) => ($visible ? 'auto' : 'none')};
  z-index: 100;

  &:hover {
    background: rgba(255, 255, 255, 0.09);
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 
      0 6px 25px rgba(0, 0, 0, 0.15),
      0 0 0 1px rgba(255, 255, 255, 0.03) inset;
  }
`;

interface ThemeOptionProps {
  $color: string;
  $active?: boolean;
}

export const ThemeOption = styled.button<ThemeOptionProps>`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  padding: 0;
  cursor: pointer;
  background: ${({ $color }) => $color};
  position: relative;
  transform: ${({ $active }) => ($active ? 'scale(1.2)' : 'scale(1)')};
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  outline: none;

  /* Активное состояние */
  &::after {
    content: '';
    position: absolute;
    top: -3px;
    left: -3px;
    right: -3px;
    bottom: -3px;
    border-radius: 50%;
    border: ${({ $active }) => ($active ? '2px solid rgba(255, 255, 255, 0.4)' : 'none')};
    transition: border 0.3s ease;
  }

  &:hover {
    transform: scale(1.25);
    box-shadow: 
      0 0 0 2px rgba(255, 255, 255, 0.2),
      0 0 20px rgba(255, 255, 255, 0.1);
  }

  ${({ $active }) => 
    $active && `
    &::after {
      border: 2px solid rgba(255, 255, 255, 0.6);
    }
    
    &:hover {
      transform: scale(1.3);
      box-shadow: 
        0 0 0 2px rgba(255, 255, 255, 0.3),
        0 0 25px rgba(255, 255, 255, 0.15);
    }
  `}
`;