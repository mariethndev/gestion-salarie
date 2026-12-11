import InscriptionForm from '../components/form/Inscription.jsx'

function InscriptionPage() {
    return (
        <main>
            <div className="container-login">

                <h1 className="mt-3 text-center">
                    S'inscrire
                </h1>

                <InscriptionForm />

            </div>
        </main>
    )
}

export default InscriptionPage