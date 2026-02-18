export default function Informe() {
  return (
    <div className="min-h-screen bg-gray-50 py-14 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-[#0A66C2] mb-3">Informe</h1>
      <p className="text-gray-700 max-w-2xl text-center">
        Comunicados oficiais, atas, avisos de manutenção e eventos da Condessa.
      </p>
      <div className="mt-8 flex gap-3">
        <button className="px-5 py-3 rounded-lg bg-[#0A66C2] text-white hover:opacity-90">Últimos avisos</button>
        <button className="px-5 py-3 rounded-lg bg-white border border-[#0A66C2]/40 text-[#0A66C2]">Arquivo</button>
      </div>
    </div>
  )
}
