import Table from 'react-bootstrap/Table'
import { afficherSalaries } from '../../controllers/salarieController.js'

function SalarieTable() {

    const salaries = afficherSalaries()

    return (
        <Table 
          striped bordered hover
        >

            <thead>
                <tr>
                    <th scope="col">Matricule</th>
                    <th scope="col">Prénom</th>
                    <th scope="col">Nom</th>
                    <th scope="col">Poste</th>
                    <th scope="col">Type de contrat</th>
                    <th scope="col">Statut</th>
               </tr>
            </thead>

            <tbody>
                {salaries.map((salarie) => (
                    <tr key={salarie.matricule}>
                        <td>{salarie.matricule}</td>
                        <td>{salarie.prenom}</td>
                        <td>{salarie.nom}</td>
                        <td>{salarie.poste}</td>
                        <td>{salarie.contrat}</td>
                        <td>{salarie.statut}</td>
                    </tr>
                ))}
            </tbody>

        </Table>
    )
}

export default SalarieTable