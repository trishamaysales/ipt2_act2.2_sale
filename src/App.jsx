import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PersonalDetails from './PersonalDetails'
import Summary from './Summary'

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <PersonalDetails/>
        <Summary/>
      </div>
    </>
  )
}

export default App