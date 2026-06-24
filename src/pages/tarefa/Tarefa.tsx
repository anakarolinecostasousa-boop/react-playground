import { useEffect, useState } from 'react'

function Tarefa() {
  const [completed, setCompleted] = useState(false)
  const [tarefa, setTarefa] = useState('')

  useEffect(() => {
    if (completed) {
      setTarefa('Parabéns! Você concluiu a tarefa!')
    }
  }, [completed])

  return (
    <main className="app-shell">
      <section className="panel">
        <h2>Componente Tarefa</h2>
        <h3 className="success">{tarefa}</h3>
        <p>Conclua a tarefa</p>
        <div className="actions">
          <button onClick={() => setCompleted(true)}>Concluir Tarefa</button>
        </div>
      </section>
    </main>
  )
}

export default Tarefa
