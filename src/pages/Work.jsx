import ProjectCard from '../components/ProjectCard.jsx'
import projects from '../projects.js'

function Work() {
  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">My Work</h1>
      <div className="grid grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  )
}

export default Work
