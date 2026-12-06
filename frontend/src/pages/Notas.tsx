
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apiRequest } from '../services/api'

interface Nota {
  id: number
  titulo: string
  conteudo: string
}

function Notas() {
  const { id } = useParams()

  const [notas, setNotas] = useState<Nota[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const [modalAberto, setModalAberto] = useState(false)
  const [notaEditando, setNotaEditando] = useState<number | null>(null)

  const [novoTitulo, setNovoTitulo] = useState('')
  const [novoConteudo, setNovoConteudo] = useState('')

  const [salvando, setSalvando] = useState(false)

  // Listar notas
  useEffect(() => {
    async function carregarNotas() {
      setCarregando(true)
      setErro('')

      try {
        const dados: Nota[] = await apiRequest(
          `/notas/?notebook_id=${id}`
        )

        setNotas(dados)
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Erro ao carregar notas.'
        )
      } finally {
        setCarregando(false)
      }
    }

    if (id) {
      carregarNotas()
    }
  }, [id])

  // Abrir formulário para criar
  function abrirNovaNota() {
    setNotaEditando(null)
    setNovoTitulo('')
    setNovoConteudo('')
    setErro('')
    setModalAberto(true)
  }

  // Abrir formulário para editar
  function abrirEdicao(nota: Nota) {
    setNotaEditando(nota.id)
    setNovoTitulo(nota.titulo)
    setNovoConteudo(nota.conteudo)
    setErro('')
    setModalAberto(true)
  }

  // Criar ou atualizar nota
  async function salvarNota(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!novoTitulo.trim()) {
      setErro('O título é obrigatório.')
      return
    }

    setSalvando(true)
    setErro('')

    try {
      if (notaEditando !== null) {
        const notaAtualizada: Nota = await apiRequest(
          `/notas/${notaEditando}`,
          {
            method: 'PUT',
            body: JSON.stringify({
              titulo: novoTitulo.trim(),
              conteudo: novoConteudo.trim(),
            }),
          }
        )

        setNotas((anteriores) =>
          anteriores.map((nota) =>
            nota.id === notaEditando ? notaAtualizada : nota
          )
        )
      } else {
        const novaNota: Nota = await apiRequest(
          `/notas/?notebook_id=${id}`,
          {
            method: 'POST',
            body: JSON.stringify({
              titulo: novoTitulo.trim(),
              conteudo: novoConteudo.trim(),
            }),
          }
        )

        setNotas((anteriores) => [...anteriores, novaNota])
      }

      setModalAberto(false)
      setNovoTitulo('')
      setNovoConteudo('')
      setNotaEditando(null)
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao salvar nota.'
      )
    } finally {
      setSalvando(false)
    }
  }

  // Excluir nota
  async function excluirNota(notaId: number) {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir esta nota?'
    )

    if (!confirmar) {
      return
    }

    setErro('')

    try {
      await apiRequest(`/notas/${notaId}`, {
        method: 'DELETE',
      })

      setNotas((anteriores) =>
        anteriores.filter((nota) => nota.id !== notaId)
      )
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao excluir nota.'
      )
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">

      {/* Cabeçalho */}
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">
          Minhas Notas
        </h1>

        <Link
          to="/notebooks"
          className="rounded-lg border border-blue-600 px-5 py-2 text-blue-600 hover:bg-blue-600 hover:text-white"
        >
          Voltar
        </Link>
      </header>

      <section className="mx-auto mt-12 max-w-6xl">

        {/* Identificação do notebook */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-700">
              Notebook #{id}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Suas anotações organizadas.
            </p>
          </div>

          <button
            type="button"
            onClick={abrirNovaNota}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            + Nova Nota
          </button>
        </div>

        {/* Erros */}
        {erro && (
          <p className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
            {erro}
          </p>
        )}

        {/* Carregamento */}
        {carregando && (
          <p className="text-slate-500">
            Carregando notas...
          </p>
        )}

        {/* Nenhuma nota */}
        {!carregando && notas.length === 0 && (
          <p className="text-slate-500">
            Este notebook ainda não possui notas.
          </p>
        )}

        {/* Cards */}
        {!carregando && notas.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {notas.map((nota) => (
              <article
                key={nota.id}
                className="flex min-h-56 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {nota.titulo}
                  </h3>

                  <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-600">
                    {nota.conteudo}
                  </p>
                </div>

                <div className="mt-6 flex justify-end gap-2">

                  <button
                    type="button"
                    onClick={() => abrirEdicao(nota)}
                    className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    onClick={() => excluirNota(nota.id)}
                    className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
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

      {/* Modal de criação e edição */}
      {modalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

            <h2 className="mb-6 text-xl font-bold text-slate-800">
              {notaEditando !== null ? 'Editar Nota' : 'Nova Nota'}
            </h2>

            <form onSubmit={salvarNota} className="space-y-4">

              <div>
                <label
                  htmlFor="titulo"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Título
                </label>

                <input
                  id="titulo"
                  type="text"
                  value={novoTitulo}
                  onChange={(event) => setNovoTitulo(event.target.value)}
                  placeholder="Digite o título da nota"
                  minLength={3}
                  maxLength={150}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="conteudo"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Conteúdo
                </label>

                <textarea
                  id="conteudo"
                  value={novoConteudo}
                  onChange={(event) => setNovoConteudo(event.target.value)}
                  placeholder="Escreva sua anotação..."
                  maxLength={500}
                  rows={6}
                  className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {erro && (
                <p className="rounded-lg bg-red-100 p-3 text-sm text-red-700">
                  {erro}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => {
                    setModalAberto(false)
                    setErro('')
                  }}
                  disabled={salvando}
                  className="rounded-lg border border-slate-300 px-5 py-2 text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={salvando}
                  className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {salvando ? 'Salvando...' : 'Salvar'}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </main>
  )
}

export default Notas
