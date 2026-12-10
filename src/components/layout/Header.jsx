import Stack from 'react-bootstrap/Stack'
import logo from '../../assets/logo.png'
import './Header.css'

function Header() {
  return (
    <Stack gap={1}>
      <div className="container-logo p-2 flex">
        <img src={logo} alt="Logo de l'application" />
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