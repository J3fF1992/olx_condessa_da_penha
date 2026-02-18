export default function WeFood() {
  return (
    <div className="min-h-screen bg-gray-50 py-14 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-[#EA1D2C] mb-3">WeFood</h1>
      <p className="text-gray-700 max-w-2xl text-center">
        Restaurantes parceiros, promoções e cardápios — delivery com gosto de vizinhança.
      </p>
      <div className="mt-8 flex gap-3">
        <button className="px-5 py-3 rounded-lg bg-[#EA1D2C] text-white hover:opacity-90">Explorar opções</button>
        <button className="px-5 py-3 rounded-lg bg-white border border-[#EA1D2C]/40 text-[#EA1D2C]">Meus pedidos</button>
      </div>
    </div>
  )
}
