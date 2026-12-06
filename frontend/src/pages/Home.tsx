
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-6 md:px-12">

      {/* Cabeçalho */}
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600">
          Bloco de Notas
        </h1>

        <Link
          to="/login"
          className="rounded-lg border border-blue-600 px-6 py-2
          font-medium text-blue-600 transition hover:bg-blue-600
          hover:text-white"
        >
          Entrar
        </Link>
      </header>

      {/* Conteúdo principal */}
      <section className="mx-auto mt-12 max-w-6xl">

        {/* Banner */}
        <div className="flex min-h-48 items-center justify-center
          rounded-2xl bg-blue-600 p-8 text-center text-white md:min-h-64"
        >
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">
              Organize suas ideias
            </h2>

            <p className="mt-3 text-blue-100">
              Seus cadernos e anotações em um só lugar.
            </p>
          </div>
        </div>

        {/* Conteúdos promocionais */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2
          lg:grid-cols-3"
        >
          <div className="flex min-h-52 items-center justify-center
            rounded-2xl bg-blue-200 p-6 text-center"
          >
            <h3 className="text-xl font-semibold text-blue-900">
              Organize suas tarefas
            </h3>
          </div>

          <div className="flex min-h-52 items-center justify-center
            rounded-2xl bg-amber-200 p-6 text-center"
          >
            <h3 className="text-xl font-semibold text-amber-900">
              Registre seus estudos
            </h3>
          </div>

          <div className="flex min-h-52 items-center justify-center
            rounded-2xl bg-green-200 p-6 text-center sm:col-span-2
            lg:col-span-1"
          >
            <h3 className="text-xl font-semibold text-green-900">
              Acompanhe suas metas
            </h3>
          </div>
        </div>

      </section>
    </main>
  )
}

export default Home
