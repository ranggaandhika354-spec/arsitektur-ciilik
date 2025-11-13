export default function Navbar(){
  return (
    <header className="bg-white shadow">
      <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
        <h1 className="font-bold text-xl">Arsitektur CiLik</h1>
        <nav>
          <a href="/" className="px-3">Home</a>
          <a href="#contact" className="px-3">Pesan</a>
        </nav>
      </div>
    </header>
  )
}
