import styled from 'styled-components';

export const LogoutButton = styled.div<{ visible: boolean }>`
  position: fixed;
  bottom: 20px;
  left: 20px;
  padding: 12px 20px;
  border-radius: 16px;
  background: rgba(255, 59, 48, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
 
 
 

  &:hover {
    transform: scale(1.05) translateX(0);
    background: rgba(255, 59, 48, 0.3);
  }
`;

export const LogoutIcon = styled.div`
  font-size: 16px;
  margin-right: 8px;
`;

export const LogoutText = styled.div`
  font-size: 14px;
  font-weight: 600;
`;