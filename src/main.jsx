import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import Header from './components/layout/Header.jsx'
import WebRoutes from './routes/web.jsx'
import NavbarGDS from './components/layout/Navbar.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Header />
      <NavbarGDS/>
      <WebRoutes />
    </BrowserRouter>
  </StrictMode>,
)