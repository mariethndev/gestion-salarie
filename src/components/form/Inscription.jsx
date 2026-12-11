import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import { Link } from 'react-router'

function InscriptionForm(){
    return (
        <Form className='mx-auto p-3 m-4'>
            <Form.Group>
                <Form.Label>
                    Prénom <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                    type="text"
                    placeholder='Votre prénom'
                    className='mb-3'
                    >
                </Form.Control>
            </Form.Group>
            
            <Form.Group>
                <Form.Label>
                    Nom <span className="text-danger">*</span>
                </Form.Label>

                <Form.Control
                    type="text"
                    placeholder='Votre nom'
                    className='mb-3'
                >
            </Form.Control>
            </Form.Group>

            <Form.Group>
                <Form.Label>
                    Mot de passe <span className="text-danger">*</span>
                 </Form.Label>

                <Form.Control
                    type="password"
                    placeholder='Votre mot de passe'
                    className='mb-3'
                >
                </Form.Control>
            </Form.Group>

            <Form.Group>
                <Form.Label>
                    Email <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                    type="email"
                    placeholder='Ex: johndoe@gmail.com'
                    className='mb-3'
                >
                </Form.Control>
            </Form.Group>

            <Button
                type="submit"
                variant='success'
                className='w-100'
            >
                S'inscrire 
            </Button>
            
            <p className="text-center mt-3">
                Déjà un compte ?{' '}
                <Link to="/login" className="text-success">
                Se connecter
                </Link>
            </p>
        </Form>
    )
}

export default InscriptionForm