import { JournalFont } from "~/components/JournalFont";

export default function Home() {
  return (
    <main className="max-w-md mt-10 mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-center text-2xl font-bold text-gray-800 mb-4">
        Seja bem-vindo ao meu site!
      </h1>

      <hr className="my-4 border-gray-300" />

      <ul className="space-y-4 text-gray-700">
        <li className="flex items-center gap-2 hover:text-blue-600 transition-colors">
          <JournalFont className="text-base font-semibold">Home</JournalFont>
          <span>- Esta página.</span>
        </li>
        <li className="flex items-center gap-2 hover:text-blue-600 transition-colors">
          <JournalFont className="text-base font-semibold">Histórico</JournalFont>
          <span>- Softwares e tecnologias desenvolvidas ao longo do tempo.</span>
        </li>
        <li className="flex items-center gap-2 hover:text-blue-600 transition-colors">
          <JournalFont className="text-base font-semibold">Snippets</JournalFont>
          <span>- Dicas e códigos com acesso rápido para eu mesmo XD.</span>
        </li>
      </ul>
    </main>
  );
}
