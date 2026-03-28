import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Timer from './Timer'
import Questions from './Questions'
import Result from './Result'

function App() {
  const [isOver, setIsOver] = useState(false)
  const [score,setScore] = useState(0)

  return (
    <>
      
      {isOver ? (<Result score={score}/>) : (<><Timer setIsOver={setIsOver}/> <Questions setIsOver={setIsOver} setScore={setScore}/></>) }
     
    </>
  )
}

export default App
