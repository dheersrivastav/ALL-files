import React from 'react'
import { useState } from 'react'

function Counter() {
    const[increament,setIncreament]=useState(0)
  return (
    <>
    <div>Counter</div>
    <button onClick={()=>setIncreament(increament+1)}>Add-{increament}</button>
    </>
  )
}

export default Counter