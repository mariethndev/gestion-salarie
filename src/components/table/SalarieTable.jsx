import Table from 'react-bootstrap/Table';

function SalarieTable() {
  return (
    <Table 
    striped 
    bordered 
    hover
    className="m-5"
    >
      <thead>
        <tr>
          <th>Matricule</th>
          <th>Prénom</th>
          <th>Nom</th>
          <th>Poste</th>
          <th>Type de contrat</th>
          <th>Statut</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Mark</td>
          <td>Otto</td>
          <td>Cuisinier</td>
          <td>CDD</td>
          <td>Actif</td>
        </tr>
      </tbody>
    </Table>
  );
}

export default SalarieTable