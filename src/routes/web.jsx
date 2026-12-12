import { Routes, Route } from 'react-router'
import LoginPage from '../pages/index.jsx'
import InscriptionPage from '../pages/inscription.jsx'
import ListeSalarie from '../pages/salarie/ListeSalarie.jsx'
import { Navigate } from 'react-router'
import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext.js'
import Utilisateurs from '../pages/utilisateurs.jsx'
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
          path="/inscription"
          element={<InscriptionPage />}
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

    <Route 
      path="/utilisateurs" 
      element={<Utilisateurs />} 
    />

    </Routes>
  )
}

export default WebRoutes