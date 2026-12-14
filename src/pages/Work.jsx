import ProjectCard from '../components/ProjectCard.jsx'
import projects from '../projects.js'

function Work() {
  return (
    <section>
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-700">
        Things I’ve made
      </p>
      <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">
        My work
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
        A few projects and exercises from my journey learning to build for the
        web.
      </p>
      <div className="mt-9 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}

export default Work
