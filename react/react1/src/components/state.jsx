import React from 'react'
import { useState } from 'react'

export default function State() {

    
    const[count,setCount]=useState(0)

    function increase(){
        setCount(count+1);
    }

  return (
    <>
    <div className='  mt-12 p-6 w-80 border-b-2 border-black' > 
        COUNTER
        <h1>Count:{count}</h1>
      <button className='w-24 p-3 bg-blue-700 text-white rounded hover:bg-blue-800' onClick={increase}>Increase</button>
    <button className='w-24 p-3 m-2.5 bg-red-700 text-white rounded hover:bg-red-800' onClick={()=>setCount(count-1)}>Decrease</button>
    </div>
      
    
    </>
  )
}
// rfc
//useEffect api calling
//redux redux toolKit
