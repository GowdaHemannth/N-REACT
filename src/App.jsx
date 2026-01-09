import { useState,useCallback } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // These is For default VAlue 8 
const [Length,SetLength]=useState(8);
  // these two Hooks is for two Check Boxes that We HAve Here 
const [NumberAllowed,SetNumberAllowed]=useState(false);
const [CharcterAllowed,SetCharcterAllowed]=useState(false);
const[PassWord,SetPassword]=useState()
//Here we will be Using Callback becuase it helps us re-Render the Function Whenever its dependencies Changes 
const passwordGenerator=useCallback(fn,[Length,NumberAllowed,CharcterAllowed,SetPassword])

  return (
    <>
    <h1 className='bg-green-400'>Captain Here </h1>
    </>
  )
}

export default App
