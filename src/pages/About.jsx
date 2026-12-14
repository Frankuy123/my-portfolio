const aboutCards = [
  {
    title: 'A little about me',
    text: 'Hi, I’m Frank. I’m learning how to turn ideas into websites with React, HTML, and CSS.',
  },
  {
    title: 'Things I enjoy',
    text: 'I enjoy being creative, learning new skills, and making projects that I can share with other people.',
  },
  {
    title: 'What’s next',
    text: 'I’m working on growing my coding skills and building websites and apps that are useful and fun to use.',
  },
]

function About() {
  return (
    <section>
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-700">
        Get to know me
      </p>
      <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">
        About me
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
        I’m curious, creative, and excited to keep learning by making things.
        Here are a few parts of my story.
      </p>
      <div className="mt-9 grid gap-5 md:grid-cols-3">
        {aboutCards.map(({ title, text }) => (
          <article
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            key={title}
          >
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default About
