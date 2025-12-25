import styled from 'styled-components';

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const StatusBar = styled.div`
  height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  color: white;
  font-weight: 600;
  margin-bottom: 10px;
  flex-shrink: 0;
`;

export const Time = styled.div`
  font-size: 17px;
`;

export const WidgetsContainer = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 12px;
  padding: 10px;
  min-height: 0;
  overflow: hidden;
  margin-bottom: 100px;
`;

export interface WidgetProps {
  $isCash?: boolean;
}

export const Widget = styled.div<WidgetProps>`
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease, background 0.3s ease;
  position: relative;
  font-size: 24px;
  font-weight: bold;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);

  &:hover {
    transform: scale(1.03);
    background: rgba(255, 255, 255, 0.25);
  }
`;

export const CashWidget = styled(Widget)`
  background: linear-gradient(135deg, rgba(255, 45, 149, 0.3), rgba(255, 88, 88, 0.3));
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.4);
  flex-direction: column;
  gap: 8px;

  &:hover {
    background: linear-gradient(135deg, rgba(255, 45, 149, 0.4), rgba(255, 88, 88, 0.4));
    transform: scale(1.05);
  }
`;

export const CashIcon = styled.div`
  font-size: 32px;
`;

export const CashText = styled.div`
  font-size: 16px;
  font-weight: 600;
`;