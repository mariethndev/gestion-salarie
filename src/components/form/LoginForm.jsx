import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import { useForm } from 'react-hook-form'
import { useState, useContext } from 'react'
import { AuthContext } from '../../contexts/AuthContext.js'
import { useNavigate } from 'react-router'
import { Link } from 'react-router'

function LoginForm() {

    const { register, handleSubmit } = useForm()

    const { setIsAuthenticated } = useContext(AuthContext)

    const navigate = useNavigate()

    const [error, setError] = useState("")

    function onSubmit(data) {

        console.log("Email correct :", data.email === "test@gmail.com")
        console.log("Mot de passe correct :", data.password === "test")

        if (data.email === "test@gmail.com" && data.password === "test") {

            setIsAuthenticated(true)
            setError("")
            navigate("/")

        } else {

            setError("Adresse e-mail ou mot de passe incorrect.")

        }
    }

    return (
        <Form
            className="mx-auto p-3"
            onSubmit={handleSubmit(onSubmit)}
        >

            <Form.Group className="mb-3" controlId="email">

                <Form.Label>
                    Adresse e-mail <span className="text-danger">*</span>
                </Form.Label>

                <Form.Control
                    type="email"
                    placeholder="Votre adresse e-mail"
                    autoComplete="username"
                    {...register("email")}
                    required
                />

            </Form.Group>

            <Form.Group className="mb-3" controlId="password">

                <Form.Label>
                    Mot de passe <span className="text-danger">*</span>
                </Form.Label>

                <Form.Control
                    type="password"
                    placeholder="Votre mot de passe"
                    autoComplete="current-password"
                    {...register("password")}
                    required
                />

            </Form.Group>

            {error && (
                <p className="alert alert-danger" role="alert">
                    {error}
                </p>
            )}

            <Button
                type="submit"
                variant="success"
                className="w-100"
            >
                Se connecter
            </Button>

            
            <p className="text-center mt-3">
                Pas encore de compte ?{' '}
                <Link to="/inscription" className="text-success">
                Créer un compte
                </Link>
            </p>

        </Form>
    )
}

export default LoginForm