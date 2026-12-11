import SalarieTable from '../../components/table/SalarieTable.jsx'
import FiltrerButton from '../../components/button/FiltrerButton.jsx'
import FiltrerModal from '../../components/modal/FiltrerModal.jsx'
import { useState } from 'react'

function ListeSalarie() {

    const [isShowModal, setShowModal] = useState(false)

    function handleOpen() {
        setShowModal(true)
    }

    function handleClose() {
        setShowModal(false)
    }

    return (
        <main className="container mt-4">

            <h1 className="text-center mb-4">
                Liste des salariés
            </h1>

            <div className="d-flex justify-content-end mb-3">
                <FiltrerButton onClick={handleOpen} />
            </div>

            <SalarieTable />

            <FiltrerModal
                show={isShowModal}
                onHide={handleClose}
            />

        </main>
    )
}

export default ListeSalarie