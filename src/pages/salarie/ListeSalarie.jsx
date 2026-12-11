import SalarieTable from '../../components/table/SalarieTable.jsx'

function ListeSalarie() {
    return (
        <main className="container mt-4">

            <h1 className="text-center mb-4">
                Liste des salariés
            </h1>

            <SalarieTable />

        </main>
    )
}

export default ListeSalarie