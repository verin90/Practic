import React from 'react';
import {
  LogoutButton,
  LogoutIcon,
  LogoutText
} from './style.logout.ts'

const Logout = () => {
  const [visible, setVisible] = React.useState(false);

  return (
    <LogoutButton visible={visible} onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
      <LogoutIcon>🚪</LogoutIcon>
      <LogoutText>Выйти</LogoutText>
    </LogoutButton>
  );
};

export default Logout;