import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-slate-950 text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link className="text-xl font-bold tracking-tight" to="/">
          Frank<span className="text-cyan-300">.</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-2 sm:gap-3">
          <Link className="rounded-full px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white" to="/">
            Home
          </Link>
          <Link className="rounded-full px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white" to="/about">
            About
          </Link>
          <Link className="rounded-full px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white" to="/work">
            Work
          </Link>
          <Link className="rounded-full px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white" to="/resume">
            Resume
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
