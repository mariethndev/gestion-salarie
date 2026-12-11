import SalarieTable from '../table/SalarieTable.jsx'

function ListeSalarie() {
    return (
        <main className="container mt-4">

            <h1 
            className="text-center mb-4"
            href="#listedessalaries">
                Liste des salariés
            </h1>

            <SalarieTable />

        </main>
    )
}

export default ListeSalarie