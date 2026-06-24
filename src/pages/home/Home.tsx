interface HomeProps {
  titulo: string
  texto: string
}

function Home(props: HomeProps) {
  return (
    <main className="app-shell">
      <section className="panel">
        <h2>{props.titulo}</h2>
        <p>{props.texto}</p>
      </section>
    </main>
  )
}

export default Home
