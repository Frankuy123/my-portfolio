import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const yourName = 'Frank'
  const currentYear = 2026
  const favoriteColor = 'blue'

  return (
    <div>
      <h1>Hello, React</h1>
      <h2>My name is {yourName}</h2>
      <p>I’m learning React in {currentYear}.</p>
      <p>This is my first React component!</p>
      <h2>Things I’m excited to build with React</h2>
      <ul>
        <li>Interactive websites</li>
        <li>Useful apps</li>
        <li>Creative projects</li>
      </ul>
      <p>My favorite color is {favoriteColor}.</p>
      <img src={heroImg} alt="hero" />
    </div>
  )
}

export default App
