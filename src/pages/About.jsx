function About() {
  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">About Me</h1>
      <div className="grid grid-cols-3 gap-6">
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-bold">Hobbies</h2>
          <p className="mt-2 text-gray-600">I enjoy learning new things and creating projects.</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-bold">Coding</h2>
          <p className="mt-2 text-gray-600">I am learning React and building websites.</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-xl font-bold">Goals</h2>
          <p className="mt-2 text-gray-600">I want to keep improving my coding skills.</p>
        </div>
      </div>
    </div>
  )
}

export default About
