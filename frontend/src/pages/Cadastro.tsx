
import { Link } from 'react-router-dom'

function Cadastro() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">

      <section className="relative flex min-h-[500px] w-full max-w-4xl flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        {/* Voltar */}
        <Link
          to="/login"
          className="absolute left-6 top-6 rounded-lg border border-blue-600 px-5 py-2 text-blue-600 transition hover:bg-blue-600 hover:text-white"
        >
          Voltar
        </Link>

        {/* Formulário */}
        <form className="flex w-full max-w-sm flex-col gap-5">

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
              placeholder="Digite seu nome de usuário"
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
              placeholder="Digite seu e-mail"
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
              placeholder="Digite sua senha"
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            className="mt-2 rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Criar conta
          </button>

        </form>
      </section>
    </main>
  )
}

export default Cadastro
