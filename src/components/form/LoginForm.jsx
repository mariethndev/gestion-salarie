import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'

function LoginForm() {
  return (
    <Form 
        className="mx-auto p-3"
    >

      <Form.Group 
        className="mb-3" 
        controlId="email"
      >
        <Form.Label>
            Adresse e-mail
        </Form.Label>

        <Form.Control
          type="email"
          placeholder="Votre adresse e-mail"
          autoComplete="username"
        />
      </Form.Group>

      <Form.Group 
        className="mb-3" 
        controlId="password"
      >
        <Form.Label>
            Mot de passe
        </Form.Label>

        <Form.Control
          type="password"
          placeholder="Votre mot de passe"
          autoComplete="current-password"
        />
      </Form.Group>

      <Button 
        type="submit" 
        variant="success" 
        className="w-100"
      >
        Se connecter
      </Button>

    </Form>
  )
}

export default LoginForm