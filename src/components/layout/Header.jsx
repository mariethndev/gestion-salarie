import Stack from 'react-bootstrap/Stack'
import logo from '../../assets/logo.png'
import './Header.css'

function Header() {
  return (
    <Stack gap={1}>
      <div className="container-logo p-2">
        <img src={logo} alt="Département de la Meuse" />
      </div>
    </Stack>
  )
}

export default Header