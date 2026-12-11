import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import { Link, useNavigate } from 'react-router'
import { useContext } from 'react'
import { AuthContext } from '../../contexts/AuthContext.js'

function NavbarGDS() {

    const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext)

    const navigate = useNavigate()

    function handleLogout() {
        setIsAuthenticated(false)
        navigate("/login", { replace: true })
    }

    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark">
                <Container>

                    <Nav className="me-auto">

                        <Nav.Link as={Link} to="/">
                            Accueil
                        </Nav.Link>

                        {isAuthenticated && (
                            <Nav.Link as={Link} to="/listeSalarie">
                                Liste des salariés
                            </Nav.Link>
                        )}

                    </Nav>

                    {isAuthenticated ? (
                        <button
                            className="btn btn-success"
                            onClick={handleLogout}
                        >
                            Se déconnecter
                        </button>
                    ) : (
                        <Link to="/login" className="btn btn-success">
                            Se connecter
                        </Link>
                    )}

                </Container>
            </Navbar>
            <br />
        </>
    )
}

export default NavbarGDS