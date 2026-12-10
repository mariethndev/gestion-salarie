import LoginForm from '../components/form/LoginForm.jsx'

function LoginPage() {
  return (
    <main>
      <div className="container-login">

        <h1 className="mt-3 text-center">
          Se connecter
        </h1>

        <LoginForm />        

      </div>
    </main>
  )
}

export default LoginPage