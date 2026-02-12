import React, { useState } from 'react'

export default function Todo() {

    const [data, setData] = useState([]);
    const [input, setInput] = useState("");


    const addTask = () => {
    
      setData([...data,input]);
      setInput("")
    
  };
    

  return (
   
  <div className="bg-white p-6 rounded-lg shadow-lg w-96">
    <h1 className="text-2xl font-bold text-center mb-4">📝 Todo List</h1>

   
    <div className="flex gap-2 mb-4">
      <input 
        type="text" 
        placeholder="Add a new task"
        className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
      onClick={addTask}>
        Add
      </button>
    </div>

 
    <ul className="space-y-2">
        {data.map((data )=>( 
        <li className="flex items-center justify-between bg-gray-50 p-2 rounded">
        <span>{data}</span>
        <button className="text-red-500 hover:text-red-700">Delete</button>
      </li>
        ))}
     
    </ul>
  </div>



    
  )
}
