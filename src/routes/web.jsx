import { Routes, Route } from 'react-router'
import LoginPage from '../pages/index.jsx'
import InscriptionForm from '../components/form/Inscription.jsx'
import SalarieTable from '../components/table/SalarieTable.jsx'

function WebRoutes() {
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
        path='/listeSalarie'
        element={<SalarieTable/>}
      />
    </Routes>
  )
}

export default WebRoutes