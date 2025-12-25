import React from 'react';
import { useTheme } from '../Context';
import {
  Ball,
  Background,
  float1,
  float2,
  float3,
  float4
} from './style.background'

type AnimationType = typeof float1 | typeof float2 | typeof float3 | typeof float4;

interface BallConfig {
  width: string;
  height: string;
  top: string;
  left: string;
  animation: AnimationType;
  animationDelay: string;
  gradient: string;
}


const Backgrounded: React.FC = () => {
  const { currentTheme, themes } = useTheme();
  const currentThemeData = themes.find(t => t.name === currentTheme) || themes[1];

   const balls: BallConfig[] = [
    {
      width: '65vmin',
      height: '65vmin',
      top: '15%',
      left: '15%',
      animation: float1,
      animationDelay: '0s',
      gradient: `radial-gradient(circle at 30% 30%, ${currentThemeData.colors.primary}, ${currentThemeData.colors.secondary})`
    },
    {
      width: '70vmin',
      height: '70vmin',
      top: '55%',
      left: '65%',
      animation: float2,
      animationDelay: '-5s',
      gradient: `radial-gradient(circle at 70% 30%, ${currentThemeData.colors.primary}, ${currentThemeData.colors.secondary})`
    },
    {
      width: '60vmin',
      height: '60vmin',
      top: '65%',
      left: '25%',
      animation: float3,
      animationDelay: '-10s',
      gradient: `radial-gradient(circle at 50% 70%, ${currentThemeData.colors.primary}, ${currentThemeData.colors.secondary})`
    },
    {
      width: '75vmin',
      height: '75vmin',
      top: '25%',
      left: '55%',
      animation: float4,
      animationDelay: '-15s',
      gradient: `radial-gradient(circle at 40% 60%, ${currentThemeData.colors.primary}, ${currentThemeData.colors.secondary})`
    }
  ];

  return (
    <Background $background={currentThemeData.colors.background}>
      {balls.map((ball, index) => (
        <Ball
          key={index}
          $width={ball.width}
          $height={ball.height}
          $top={ball.top}
          $left={ball.left}
          $animation={ball.animation}
          $animationDelay={ball.animationDelay}
          $gradient={ball.gradient}
        />
      ))}
    </Background>
  );
};

export default Backgrounded;