import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'

function FiltrerModal({ show, onHide }) {

    return (
    <Modal show={show} onHide={onHide}>

            <Modal.Header>
                <Modal.Title>
                    Filtrer les salariés
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                Choisissez vos critères de filtrage.
            </Modal.Body>

            <Modal.Footer>
                <Button
                    variant="secondary"
                    onClick={onHide}
                >
                    Annuler
                </Button>

                <Button variant="success">
                    Appliquer
                </Button>
            </Modal.Footer>

        </Modal>
    )
}

export default FiltrerModal