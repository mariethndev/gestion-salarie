import Table from 'react-bootstrap/Table'

function UtilisateurTable({ utilisateurs }) {

    return (
        <Table striped bordered hover responsive>

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nom complet</th>
                    <th>Pseudo</th>
                    <th>Email</th>
                </tr>
            </thead>

            <tbody>

                {utilisateurs.map((utilisateur) => (

                    <tr key={utilisateur.id}>
                        <td>{utilisateur.id}</td>
                        <td>{utilisateur.name}</td>
                        <td>{utilisateur.username}</td>
                        <td>{utilisateur.email}</td>
                    </tr>

                ))}

            </tbody>

        </Table>
    )
}

export default UtilisateurTable