import SalarieTable from '../../components/table/SalarieTable.jsx'
import FiltrerButton from '../../components/button/FiltrerButton.jsx'
import FiltrerModal from '../../components/modal/FiltrerModal.jsx'
import { useState } from 'react'
import { afficherSalaries } from '../../controllers/salarieController.js'

function ListeSalarie() {

    const [isShowModal, setShowModal] = useState(false)

    const [filtres, setFiltres] = useState({
        contrat: "",
        statut: ""
    })

    function handleOpen() {
        setShowModal(true)
    }

    function handleClose() {
        setShowModal(false)
    }

    function handleFilter(criteres) {
        setFiltres(criteres)
        setShowModal(false)
    }

    const salaries = afficherSalaries()

    const salariesFiltres = salaries.filter((salarie) => {

        const contratValide =
            filtres.contrat === "" ||
            salarie.contrat === filtres.contrat

        const statutValide =
            filtres.statut === "" ||
            salarie.statut === filtres.statut

        return contratValide && statutValide

    })

    return (
        <main className="container mt-4">

            <h1 className="text-center mb-4">
                Liste des salariés
            </h1>

            <div className="d-flex justify-content-end mb-3">
                <FiltrerButton onClick={handleOpen} />
            </div>

            <SalarieTable salaries={salariesFiltres} />

            <FiltrerModal
                show={isShowModal}
                onHide={handleClose}
                onApply={handleFilter}
            />

        </main>
    )
}

export default ListeSalarie