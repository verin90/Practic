import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Menu from './Menu/Menu.tsx'
import Backgrounded from './Background/Backgrounded.tsx'
import Logout from './Buttons/Logout/Logout.tsx'
import Shift from './Buttons/Shift/Shift.tsx'
import { ThemeProvider } from './Context.tsx'
import Color from './Colors/ThemeSwitcher.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <Backgrounded/>
      <Color/>
      <Menu />
      <Logout/>
      <Shift/>
    </ThemeProvider>
  </StrictMode>,
)
