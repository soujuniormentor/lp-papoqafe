
import Link from "next/link";

export default function QafezinhoLandingPage() {
  return (
    <main className="min-h-screen bg-amber-500 flex flex-col items-center px-6 py-12">
      {/* Header */}
      <header className="w-full max-w-3xl text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">☕ QAfezinho – Bate-papo sobre Qualidade de Software</h1>
        <p className="text-lg text-gray-700">
          Um encontro leve para falar sobre Qualidade de Software
          Aprenda, conecte-se e evolua com conversas rápidas, objetivas e acolhedoras sobre QA.
        </p>
        <br></br>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Sobre o Projeto</h2>
        <p className="text-lg text-gray-700">
          O QAfezinho nasceu para tornar o aprendizado em Qualidade de Software mais simples 
          e humano. Aqui, falamos de testes, ferramentas, carreira e boas práticas em um formato descontraído, direto ao ponto
        </p>
      </header>

      {/* CTA principal */}
      <section className="w-full max-w-xl bg-amber-700 shadow-lg rounded-2xl p-8 mb-12 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Quero participar</h2>
        <p className="text-gray-600 mb-6">
          {/* Quer participar do próximo QAfezinho? Deixe seu interesse no formulário abaixo. */}
        </p>

        <Link
          href="https://docs.google.com/forms/d/e/1FAIpQLSfzR8-bo1BuDWDOrSQq-JNngXZhtHlR1cRJHgY46RAmVXKl4g/viewform?usp=publish-editor"
          className="inline-block bg-lime-700 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all"
          target="_blank"
        >
          Formulário de cadastro
        </Link>
      </section>

      {/* Sessão de links para questionários */}
      <section className="w-full max-w-2xl bg-amber-700 shadow-md rounded-2xl p-8">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">📑 Questione-me</h3>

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
        </ul>
      </section>

      {/* Rodapé */}
      <footer className="mt-12 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} QAfezinho – Comunidade de Qualidade de Software
      </footer>
    </main>
  );
}

