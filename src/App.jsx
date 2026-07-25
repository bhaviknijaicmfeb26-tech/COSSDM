import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h2>Sign Up</h2>
<h1>Hello World</h1>
      <form>
        <label>Email:</label>
        <br />
        <input type="email" placeholder="Enter Email" />
        <br />
        <br />

        <label>Password:</label>
        <br />
        <input type="password" placeholder="Enter Password" />
        <br />
        <br />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  )
}

export default App
