import Stack from 'react-bootstrap/Stack'
import logo from '../../assets/logo.png'
import './Header.css'
import { Link } from 'react-router'

function Header() {
  return (
    <Stack gap={1}>
      <div className="container-logo p-2 flex">
        
        <Link to="/login">
          <img
            src={logo}
            alt="Retour à la page de connexion"
          />
        </Link>
        
        <div className="container-title">
          <h1
            className="text-dark"
          >
            Gestion des salariés
          </h1>
          <p>Application de gestion de ressources humaines</p>
        </div>
      </div>
    </Stack>
  )
}

export default Header