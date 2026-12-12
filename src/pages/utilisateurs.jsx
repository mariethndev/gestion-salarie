import { useState, useEffect } from 'react'
import UtilisateurTable from '../components/table/UtilisateurTable.jsx'

function Utilisateurs() {

    const [utilisateurs, setUtilisateurs] = useState([])

    useEffect(() => {

        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => setUtilisateurs(data))
            .catch(error => console.error(error))
    }, [])

        console.log(utilisateurs)

    return (
        <main className="container mt-4">

            <h1 className="text-center">
                Liste des utilisateurs
            </h1>

            <UtilisateurTable utilisateurs={utilisateurs} />

            <p className="text-center">
                Nombre d'utilisateurs : {utilisateurs.length}
            </p>

        </main>
    )
}

export default Utilisateurs