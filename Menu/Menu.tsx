import React from 'react';
import {
Container,
StatusBar,
Time,
WidgetsContainer,
Widget,
CashWidget,
CashIcon,
CashText
} from './style.Menu.ts'


const Menu: React.FC = () => {
  return (
    <Container>
      <StatusBar>
        <Time id="current-time">9:41</Time>
      </StatusBar>
      <WidgetsContainer>
        {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => (
          <Widget key={num}>
            {num}
          </Widget>
        ))}
        <CashWidget id="cashButton">
          <CashIcon>💰</CashIcon>
          <CashText>Касса</CashText>
        </CashWidget>
      </WidgetsContainer>
    </Container>
  );
};


export default Menu;