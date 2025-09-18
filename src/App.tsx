import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>카운터 {count}</h1>
      <button 
        onClick={() =>{
          setCount(count +1)
          setCount(count +1)
          setCount(count +1)
          setCount(count +1)
          setCount(count +1)
          }
        }
      >
          증가
          </button>
    </>
  )
}


export default App
