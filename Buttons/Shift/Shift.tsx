import React, { useEffect, useRef, useState } from 'react';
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

const successAppear = keyframes`
  0%   { opacity: 0; transform: scale(0.95); }
  10%  { opacity: 1; transform: scale(1); }
  85%  { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.95); }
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

export const ShiftTitle = styled.div`...`; /* оставь свой стиль */
export const ShiftSubtitle = styled.div`...`;
export const Mr2 = styled.span`...`;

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

export const ShiftSuccessText = styled.div`...`;
export const ShiftTimerContent = styled.div`...`;
export const TimerDigit = styled.div`...`;
export const TimerSymbol = styled.div`...`;
export const ShiftNotification = styled.div`...`;
export const ShiftShimmer = styled.div`...`;

/* Компонент Shift */
const Shift: React.FC = () => {
  // 'idle' — до клика; 'success' — показываем сообщение 2s; 'timer' — показываем таймер
  const [status, setStatus] = useState<'idle' | 'success' | 'timer'>('idle');

  // безопасная типизация таймера для браузера
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // очистка при размонтировании
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    if (status === 'idle') {
      setStatus('success');
      // через 2 секунды переключаемся на таймер
      timerRef.current = setTimeout(() => {
        setStatus('timer');
        timerRef.current = null;
      }, 2000);
    } else {
      // при повторном клике сбрасываем
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setStatus('idle');
    }
  };

  return (
    <ShiftButtonContainer
      visible={status !== 'idle'}
      onClick={handleClick}
      className={status !== 'idle' ? 'visible' : ''}
    >
      <ShiftMainContent hidden={status !== 'idle'}>
        <ShiftTitle>Открыть смену</ShiftTitle>
        <ShiftSubtitle>
          <Mr2>✅</Mr2> Вижу ККТ
        </ShiftSubtitle>
      </ShiftMainContent>

      {status === 'success' && (
        <ShiftSuccessContent>
          <ShiftSuccessText>🎉 Поздравляем, смена открыта! 🎉</ShiftSuccessText>
        </ShiftSuccessContent>
      )}

      {status === 'timer' && (
        <ShiftTimerContent>
          <div className="text_content">
            <div className="text-main">Смена закроется через</div>
            <div className="text-time" style={{ display: 'flex', alignItems: 'center', marginTop: 6 }}>
              <TimerDigit id="hours">08</TimerDigit>
              <TimerSymbol>:</TimerSymbol>
              <TimerDigit id="minutes">00</TimerDigit>
              <TimerSymbol>:</TimerSymbol>
              <TimerDigit id="seconds">00</TimerDigit>
            </div>
            <div className="text-notification">
              <ShiftNotification>⏱️ Автоматическое закрытие</ShiftNotification>
            </div>
          </div>
        </ShiftTimerContent>
      )}

      <ShiftShimmer id="shimmer" />
    </ShiftButtonContainer>
  );
};

export default Shift;