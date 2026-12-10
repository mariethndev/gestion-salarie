import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'

function InscriptionForm(){
    return (
        <Form className='mx-auto p-3 m-4'>
            <Form.Group>
                <Form.Label>
                    Prénom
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
                    Nom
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
                    Mot de passe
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
                    Email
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
        </Form>
    )
}

export default InscriptionForm