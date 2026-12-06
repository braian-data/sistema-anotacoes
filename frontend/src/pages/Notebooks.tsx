
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'

interface Notebook {
  id: number
  titulo: string
}

function Notebooks() {
  const [notebooks, setNotebooks] = useState<Notebook[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [novoTitulo, setNovoTitulo] = useState('')
  const [criando, setCriando] = useState(false)

  const cores = [
    'bg-blue-200',
    'bg-amber-200',
    'bg-green-200',
    'bg-purple-200',
    'bg-pink-200',
  ]

  // Carregar notebooks
  useEffect(() => {
    async function carregarNotebooks() {
      try {
        const dados: Notebook[] = await apiRequest('/notebooks/')
        setNotebooks(dados)
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Erro ao carregar notebooks.'
        )
      } finally {
        setCarregando(false)
      }
    }

    carregarNotebooks()
  }, [])

  // Criar notebook
  async function criarNotebook() {
    if (!novoTitulo.trim()) {
      return
    }

    setCriando(true)
    setErro('')

    try {
      const novoNotebook: Notebook = await apiRequest('/notebooks/', {
        method: 'POST',
        body: JSON.stringify({
          titulo: novoTitulo.trim(),
        }),
      })

      setNotebooks((anteriores) => [...anteriores, novoNotebook])
      setNovoTitulo('')
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao criar notebook.'
      )
    } finally {
      setCriando(false)
    }
  }

  // Excluir notebook
  async function excluirNotebook(id: number) {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir este notebook?'
    )

    if (!confirmar) {
      return
    }

    setErro('')

    try {
      await apiRequest(`/notebooks/${id}`, {
        method: 'DELETE',
      })

      setNotebooks((anteriores) =>
        anteriores.filter((notebook) => notebook.id !== id)
      )
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao excluir notebook.'
      )
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">

      {/* Cabeçalho */}
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">
          Meus Notebooks
        </h1>

        <Link
          to="/"
          className="rounded-lg border border-blue-600 px-5 py-2 text-blue-600 hover:bg-blue-600 hover:text-white"
        >
          Sair
        </Link>
      </header>

      {/* Conteúdo */}
      <section className="mx-auto mt-12 max-w-6xl">

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-semibold text-slate-700">
            Meus cadernos
          </h2>

          {/* Formulário de criação */}
          <form
            onSubmit={(event) => {
              event.preventDefault()
              criarNotebook()
            }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={novoTitulo}
              onChange={(event) => setNovoTitulo(event.target.value)}
              placeholder="Nome do notebook"
              minLength={3}
              maxLength={100}
              required
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              disabled={criando}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {criando ? 'Criando...' : '+ Novo Notebook'}
            </button>
          </form>
        </div>

        {/* Estados da requisição */}
        {carregando && (
          <p className="text-slate-500">
            Carregando notebooks...
          </p>
        )}

        {erro && (
          <p className="rounded-lg bg-red-100 p-4 text-red-700">
            {erro}
          </p>
        )}

        {!carregando && !erro && notebooks.length === 0 && (
          <p className="text-slate-500">
            Você ainda não possui notebooks.
          </p>
        )}

        {/* Cards */}
        {!carregando && !erro && notebooks.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {notebooks.map((notebook, index) => (
              <article
                key={notebook.id}
                className={`${cores[index % cores.length]} flex min-h-52 flex-col justify-between rounded-2xl p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md`}
              >
                <h3 className="text-2xl font-bold text-slate-800">
                  {notebook.titulo}
                </h3>

                <div className="flex items-center justify-between">
                  <Link
                    to={`/notebooks/${notebook.id}/notas`}
                    className="rounded-lg bg-white/70 px-4 py-2 font-medium text-slate-800 hover:bg-white"
                  >
                    Abrir caderno
                  </Link>

                  <button
                    type="button"
                    onClick={() => excluirNotebook(notebook.id)}
                    className="rounded-lg bg-white/70 px-3 py-2 text-sm text-red-600 hover:bg-white"
                  >
                    Excluir
                  </button>
                </div>
              </article>
            ))}

          </div>
        )}

        {/* Lixeira */}
        <div className="mt-12 border-t border-slate-200 pt-6">
          <button
            type="button"
            disabled
            className="cursor-not-allowed text-sm text-slate-400"
          >
            Lixeira — Coming Soon
          </button>
        </div>

      </section>
    </main>
  )
}

export default Notebooks
