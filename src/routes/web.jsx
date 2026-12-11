import { Routes, Route } from 'react-router'
import LoginPage from '../pages/index.jsx'
import InscriptionForm from '../components/form/Inscription.jsx'
import ListeSalarie from '../pages/salarie/ListeSalarie.jsx'
import { Navigate } from 'react-router'
import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext.js'

function WebRoutes() {
      
const { isAuthenticated } = useContext(AuthContext)

  return (
    <Routes>
      <Route
        path="/"
        element={null}
      />

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route 
        path='/inscription'
        element={<InscriptionForm/>}
      />

    <Route
        path="/listeSalarie"
        element={<ListeSalarie />}
    />

    <Route
        path="/listeSalarie"
        element={
            isAuthenticated
                ? <ListeSalarie />
                : <Navigate to="/login" replace />
        }
    />
    </Routes>
  )
}

export default WebRoutes