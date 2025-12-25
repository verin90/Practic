import styled, { keyframes } from 'styled-components';

type AnimationType = typeof float1 | typeof float2 | typeof float3 | typeof float4;

export const float1 = keyframes`
  0% { transform: translate3d(0, 0, 0) scale(1); }
  20% { transform: translate3d(5vw, 8vh, 0) scale(1.05); }
  40% { transform: translate3d(12vw, -4vh, 0) scale(0.95); }
  60% { transform: translate3d(-8vw, 10vh, 0) scale(1.1); }
  80% { transform: translate3d(-4vw, -6vh, 0) scale(0.9); }
  100% { transform: translate3d(0, 0, 0) scale(1); }
`;

export const float2 = keyframes`
  0% { transform: translate3d(0, 0, 0) scale(1); }
  15% { transform: translate3d(-6vw, 12vh, 0) scale(1.1); }
  30% { transform: translate3d(10vw, -8vh, 0) scale(0.9); }
  50% { transform: translate3d(-12vw, -10vh, 0) scale(1.05); }
  70% { transform: translate3d(8vw, 6vh, 0) scale(0.95); }
  85% { transform: translate3d(-5vw, 8vh, 0) scale(1.08); }
  100% { transform: translate3d(0, 0, 0) scale(1); }
`;

export const float3 = keyframes`
  0% { transform: translate3d(0, 0, 0) scale(1); }
  25% { transform: translate3d(8vw, -10vh, 0) scale(0.92); }
  45% { transform: translate3d(-6vw, 14vh, 0) scale(1.15); }
  65% { transform: translate3d(12vw, 4vh, 0) scale(0.85); }
  80% { transform: translate3d(-10vw, -8vh, 0) scale(1.07); }
  100% { transform: translate3d(0, 0, 0) scale(1); }
`;

export const float4 = keyframes`
  0% { transform: translate3d(0, 0, 0) scale(1); }
  20% { transform: translate3d(-10vw, -6vh, 0) scale(1.06); }
  40% { transform: translate3d(6vw, 10vh, 0) scale(0.88); }
  60% { transform: translate3d(-8vw, -12vh, 0) scale(1.12); }
  80% { transform: translate3d(10vw, 5vh, 0) scale(0.94); }
  100% { transform: translate3d(0, 0, 0) scale(1); }
`;

export const Background = styled.div<{ $background: string }>`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  overflow: hidden;
  z-index: -1;
  background: ${props => props.$background};
  transition: background 0.5s ease;
`;
interface BallProps {
  $width: string;
  $height: string;
  $top: string;
  $left: string;
  $animation: AnimationType;
  $animationDelay: string;
  $gradient: string;
}

export const Ball = styled.span<BallProps>`
  position: absolute;
  border-radius: 50%;
  backface-visibility: hidden;
  opacity: 0.7;
  filter: blur(60px);
  transition: all 1.5s ease;
  
  width: ${props => props.$width};
  height: ${props => props.$height};
  top: ${props => props.$top};
  left: ${props => props.$left};
  background: ${props => props.$gradient};
  
  animation: ${props => props.$animation} ${props => {
    switch(props.$animation) {
      case float1: return '45s';
      case float2: return '50s';
      case float3: return '55s';
      case float4: return '60s';
      default: return '45s';
    }
  }} infinite ease-in-out;
  animation-delay: ${props => props.$animationDelay};
`;