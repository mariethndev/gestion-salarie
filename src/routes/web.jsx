import { Routes, Route } from 'react-router'
import LoginPage from '../pages/index.jsx'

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
    </Routes>
  )
}

export default WebRoutes