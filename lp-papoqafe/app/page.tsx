
import Link from "next/link";

export default function QafezinhoLandingPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-12">
      {/* Header */}
      <header className="w-full max-w-3xl text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">☕ QAfezinho – Bate-papo sobre Qualidade de Software</h1>
        <p className="text-lg text-gray-600">
          Um encontro leve e descontraído para falar sobre QA, carreira, testes, automação e troca de experiências.
        </p>
      </header>

      {/* CTA principal */}
      <section className="w-full max-w-xl bg-white shadow-lg rounded-2xl p-8 mb-12 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Cadastre-se para participar</h2>
        <p className="text-gray-600 mb-6">
          {/* Quer participar do próximo QAfezinho? Deixe seu interesse no formulário abaixo. */}
        </p>

        <Link
          href="https://seu-link-do-formulario.com"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all"
        >
          Preencher formulário de interesse
        </Link>
      </section>

      {/* Sessão de links para questionários */}
      <section className="w-full max-w-2xl bg-white shadow-md rounded-2xl p-8">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">📑 Questionários</h3>

        <ul className="space-y-4">
          <li>
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSfBPl2jQWMY4Fy-rE65OHP8rl7rT6Y-0oTU4HpuLlZH_iUCYQ/viewform?usp=publish-editor"
              className="block bg-gray-100 hover:bg-gray-200 p-4 rounded-xl text-gray-800 font-medium transition-all"
              target="_blank"
            >
              Questionário 1 – Técnico de QA
            </Link>
          </li>

          <li>
            <Link
              href="https://link-questionario-2.com"
              className="block bg-gray-100 hover:bg-gray-200 p-4 rounded-xl text-gray-800 font-medium transition-all"
            >
              Questionário 2 – Ferramentas de Teste em construção
            </Link>
          </li>

          <li>
            <Link
              href="https://link-questionario-3.com"
              className="block bg-gray-100 hover:bg-gray-200 p-4 rounded-xl text-gray-800 font-medium transition-all"
            >
              Questionário 3 – Perfil Profissional em construção
            </Link>
          </li>
        </ul>
      </section>

      {/* Rodapé */}
      <footer className="mt-12 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} QAfezinho – Comunidade de Qualidade de Software
      </footer>
    </main>
  );
}

