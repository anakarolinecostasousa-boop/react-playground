import { useState } from 'react'

function Contador() {
  const [valor, setValor] = useState(0)

  function adicionarUm() {
    setValor(valor + 1)
  }

  function removerUm() {
    setValor(valor - 1)
  }

  return (
    <main className="app-shell">
      <section className="panel">
        <h2>Componente Contador</h2>
        <p>
          O valor atual é: <span className="value">{valor}</span>
        </p>
        <div className="actions">
          <button onClick={adicionarUm}>Adicionar 1</button>
          <button className="secondary" onClick={removerUm}>
            Remover 1
          </button>
        </div>
      </section>
    </main>
  )
}

export default Contador
