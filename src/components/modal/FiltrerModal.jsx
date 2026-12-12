import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { useState, useEffect } from 'react'

function FiltrerModal({ show, onHide, onApply }) {

    const [contrat, setContrat] = useState("")
    const [statut, setStatut] = useState("")

    useEffect(() => {

    }, [])

    function handleApply() {
        onApply({
            contrat: contrat,
            statut: statut
        })
    }

    return (
    <Modal show={show} onHide={onHide}>

            <Modal.Header>
                <Modal.Title>
                    Filtrer les salariés
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form.Group className="mb-3" controlId="contrat">
                    <Form.Label>
                        Type de contrat
                    </Form.Label>

                    <Form.Select
                     value={contrat}
                     onChange={(e) => setContrat(e.target.value)}
                    >
                        <option value="">Tous les contrats</option>
                        <option value="CDI">CDI</option>
                        <option value="CDD">CDD</option>
                        <option value="Alternance">Alternance</option>
                    </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3" controlId="statut">

                    <Form.Label>
                        Statut
                    </Form.Label>

                    <Form.Select
                        value={statut}
                        onChange={(e) => setStatut(e.target.value)}
                    >
                        <option value="">Tous les statuts</option>
                        <option value="Actif">Actif</option>
                        <option value="Inactif">Inactif</option>
                    </Form.Select>
                </Form.Group>
            </Modal.Body>

            <Modal.Footer>
                <Button
                    variant="secondary"
                    onClick={onHide}
                >
                    Annuler
                </Button>

                <Button
                    variant="success"
                    onClick={handleApply}
                >
                    Appliquer
                </Button>
            </Modal.Footer>

        </Modal>
    )
}

export default FiltrerModal