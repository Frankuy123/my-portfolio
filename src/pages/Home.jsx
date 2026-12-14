import { useState } from 'react'
import { Link } from 'react-router-dom'

function Home() {
  const [photoUnavailable, setPhotoUnavailable] = useState(false)

  return (
    <section className="grid items-center gap-10 py-8 md:grid-cols-[auto_1fr] md:gap-14 md:py-16">
      {photoUnavailable ? (
        <div
          aria-label="Add a photo at public/images/me.jpg"
          className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 text-5xl font-black text-slate-950 shadow-xl ring-8 ring-white"
          role="img"
        >
          FN
        </div>
      ) : (
        <img
          alt="Frank"
          className="h-40 w-40 rounded-full object-cover shadow-xl ring-8 ring-white"
          onError={() => setPhotoUnavailable(true)}
          src="/images/me.jpg"
        />
      )}
      <div>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-700">
          Welcome to my portfolio
        </p>
        <h1 className="text-5xl font-black tracking-tight sm:text-6xl">
          Hi, I&apos;m Frank.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
          I&apos;m learning React and enjoy building creative websites and useful
          apps. This is where I share what I&apos;m making and what I&apos;m
          learning along the way.
        </p>
        {photoUnavailable && (
          <p className="mt-3 text-sm text-slate-500">
            Add your photo as <code>public/images/me.jpg</code> to replace the
            initials.
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            className="rounded-full bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800"
            to="/work"
          >
            Explore my work
          </Link>
          <Link
            className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:border-cyan-700 hover:text-cyan-800"
            to="/about"
          >
            More about me
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Home
