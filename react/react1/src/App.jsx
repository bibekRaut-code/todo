import { useState } from 'react'

import './App.css'
import Nav from './nav'
import State from './components/state'
import InfoCard from './components/InfoCard'
import Todo from './components/todo'

function App() {
  
   const infoData = [
    { id: 1, name: "Bibek", duration: 12 },
    { id: 2, name: "Aayush", duration: 8 },
    { id: 3, name: "Sta", duration: 15 },
  ];

  return (
    <>
    
   <Todo/>

    </>
  )
}

export default App
