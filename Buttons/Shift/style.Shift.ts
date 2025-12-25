import styled, { keyframes } from 'styled-components';

const gradientShift = keyframes`
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

export const ShiftButtonContainer = styled.div<{ visible: boolean }>`
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%) translateY(30px);
  background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  animation: ${gradientShift} 15s ease infinite;
  height: 80px;
  width: 300px;
  border-radius: 20px;
  overflow: hidden;
  transform: translateX(-50%) scale(1.03);
  cursor: pointer;
  border: none;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 20px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  &.visible {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;


export const ShiftMainContent = styled.div<{ hidden: boolean }>`
  position: relative;
  z-index: 10;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  will-change: transform, opacity;
  opacity: ${({ hidden }) => (hidden ? 0 : 1)};
  transform: ${({ hidden }) => (hidden ? 'scale(0.98)' : 'scale(1)')};
  pointer-events: ${({ hidden }) => (hidden ? 'none' : 'auto')};
`;

export const ShiftTitle = styled.div`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 5px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

export const ShiftSubtitle = styled.div`
  font-size: 14px;
  opacity: 0.9;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
`;

export const Mr2 = styled.span`
  margin-right: 8px;
`;


const successAppear = keyframes`
  0%   { opacity: 0; transform: scale(0.95); }
  10%  { opacity: 1; transform: scale(1); } /* вход */
  85%  { opacity: 1; transform: scale(1); } /* удержание */
  100% { opacity: 0; transform: scale(0.95); } /* выход */
`;

export const ShiftSuccessContent = styled.div`
  position: absolute;
  inset: 0;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to right, #8B5CF6, #EC4899);
  border-radius: 20px;
  z-index: 30;
  will-change: transform, opacity;
  animation: ${successAppear} 2s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
`;

export const ShiftSuccessText = styled.div`
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

export const ShiftTimerContent = styled.div`
  position: absolute;
  inset: 0;
  padding: 15px;
  background: linear-gradient(to right, #10B981, #3B82F6);
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 30;
  transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  will-change: transform, opacity;
`;


export const TimerDigit = styled.div`
  font-variant-numeric: tabular-nums;
  transition: all 0.3s ease;
  font-size: 24px;
  font-weight: bold;
  min-width: 32px;
  text-align: center;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

export const TimerSymbol = styled.div`
  margin: 0 4px;
`;

export const ShiftNotification = styled.div`
  font-size: 14px;
  opacity: 0.9;
  text-align: center;
  margin-top: 8px;
`;

export const ShiftShimmer = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    transparent,
    rgba(255, 255, 255, 0.15),
    transparent
  );
  transform: translateX(-100%) skewX(-12deg);
  transition: transform 1.5s ease;
  z-index: 5;
`;
