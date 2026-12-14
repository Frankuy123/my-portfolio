function ProjectCard(props) {
  return (
    <div className="rounded-lg bg-white p-4 shadow">
      {props.image && (
        <img
          src={props.image}
          alt={props.title}
          className="w-full rounded"
        />
      )}
      <h2 className="mt-3 text-xl font-bold">{props.title}</h2>
      {props.date && <p className="text-sm text-gray-400">{props.date}</p>}
      <p className="text-gray-600">{props.description}</p>
      <div className="mt-2 flex gap-4">
        {props.link && <a className="text-blue-600" href={props.link}>View project</a>}
        {props.repo && <a className="text-gray-600" href={props.repo}>Source code</a>}
      </div>
    </div>
  )
}

export default ProjectCard
