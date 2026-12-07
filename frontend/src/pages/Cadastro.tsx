
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'

function Cadastro() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [carregando, setCarregando] = useState(false)
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleCadastro(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setErro('')
    setMensagem('')
    setCarregando(true)

    try {
      await apiRequest('/usuarios/', {
        method: 'POST',
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      })

      setMensagem('Conta criada com sucesso! Agora você pode fazer login.')

      setUsername('')
      setEmail('')
      setPassword('')

    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao criar conta.'
      )
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <section className="relative flex min-h-[500px] w-full max-w-4xl flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        <Link
          to="/login"
          className="absolute left-6 top-6 rounded-lg border border-blue-600 px-5 py-2 text-blue-600 transition hover:bg-blue-600 hover:text-white"
        >
          Voltar
        </Link>

        <form
          onSubmit={handleCadastro}
          className="flex w-full max-w-sm flex-col gap-5"
        >
          <h1 className="mb-4 text-center text-3xl font-bold text-slate-800">
            Criar conta
          </h1>

          <div className="flex flex-col gap-2">
            <label htmlFor="username" className="font-medium text-slate-700">
              Criar Username
            </label>

            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Digite seu nome de usuário"
              minLength={3}
              maxLength={50}
              required
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-medium text-slate-700">
              Criar E-mail
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu e-mail"
              required
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-medium text-slate-700">
              Criar Senha
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Digite sua senha"
              minLength={8}
              maxLength={128}
              required
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {erro && (
            <p className="text-center text-sm text-red-600">
              {erro}
            </p>
          )}

          {mensagem && (
            <p className="text-center text-sm text-green-600">
              {mensagem}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="mt-2 rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {carregando ? 'Criando conta...' : 'Criar conta'}
          </button>

        </form>
      </section>
    </main>
  )
}

export default Cadastro
