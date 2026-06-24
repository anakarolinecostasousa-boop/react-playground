import { useState } from 'react'
import Home from '../home/Home'

function Login() {
  const [isLogged, setIsLogged] = useState(false)

  return (
    <>
      {isLogged ? (
        <Home titulo="Componente Home" texto="Bem-vindo de Volta!" />
      ) : (
        <main className="app-shell">
          <section className="panel">
            <h2>Componente Login</h2>
            <p>Entre para acessar o componente Home.</p>
            <div className="actions">
              <button onClick={() => setIsLogged(true)}>Entrar</button>
            </div>
          </section>
        </main>
      )}
    </>
  )
}

export default Login
