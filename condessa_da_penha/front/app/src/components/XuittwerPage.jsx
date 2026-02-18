export default function Xuittwer() {
  return (
    <div className="min-h-screen bg-gray-50 py-14 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-black mb-3">Xuittwer</h1>
      <p className="text-gray-700 max-w-2xl text-center">
        Microposts entre vizinhos. Siga, curta e compartilhe — com civilidade 😉
      </p>
      <div className="mt-8 flex gap-3">
        <button className="px-5 py-3 rounded-lg bg-black text-white hover:opacity-90">Nova postagem</button>
        <button className="px-5 py-3 rounded-lg bg-white border border-black/30 text-black">Explorar</button>
      </div>
    </div>
  )
}
