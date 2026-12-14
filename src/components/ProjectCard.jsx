function ProjectCard({ title, date, description, image, link, repo }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {image ? (
        <img
          alt={`${title} project preview`}
          className="aspect-video w-full object-cover"
          loading="lazy"
          src={image}
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-video items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-cyan-900"
        >
          <span className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-2xl font-black text-white backdrop-blur">
            {title}
          </span>
        </div>
      )}
      <div className="p-6">
        {date && (
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-700">
            {date}
          </p>
        )}
        <h2 className="mt-2 text-2xl font-bold">{title}</h2>
        <p className="mt-3 leading-relaxed text-slate-600">{description}</p>
        {(link || repo) && (
          <div className="mt-5 flex flex-wrap gap-4">
            {link && (
              <a
                className="font-semibold text-cyan-800 underline-offset-4 hover:underline"
                href={link}
                rel="noreferrer"
                target="_blank"
              >
                View project
              </a>
            )}
            {repo && (
              <a
                className="font-semibold text-slate-700 underline-offset-4 hover:underline"
                href={repo}
                rel="noreferrer"
                target="_blank"
              >
                Source code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
