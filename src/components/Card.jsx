function Card() {
  const title = 'My First React Project'
  const description = 'I build this - frank nguyen'
  const emoji = '💻'

  return (
    <div className="card">
      <span style={{ fontSize: '48px' }}>{emoji}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default Card
