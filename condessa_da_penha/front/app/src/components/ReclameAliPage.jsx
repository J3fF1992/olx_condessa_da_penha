export default function ReclameAli() {
  return (
    <div className="min-h-screen bg-gray-50 py-14 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-[#1ABC5B] mb-3">ReclameAli</h1>
      <p className="text-gray-700 max-w-2xl text-center">
        Abra chamados, elogios e sugestões. Tudo com transparência e bom humor.
      </p>
      <div className="mt-8 flex gap-3">
        <button className="px-5 py-3 rounded-lg bg-[#1ABC5B] text-white hover:opacity-90">Nova manifestação</button>
        <button className="px-5 py-3 rounded-lg bg-white border border-[#1ABC5B]/40 text-[#1ABC5B]">Minhas solicitações</button>
      </div>
    </div>
  )
}
