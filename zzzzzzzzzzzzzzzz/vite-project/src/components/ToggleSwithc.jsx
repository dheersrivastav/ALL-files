import React, { useState } from 'react'
import { FaToggleOn, FaToggleOff } from 'react-icons/fa';

function ToggleSwithc() {
    const[On,setOn]=useState(false)
  return (
    <div>
      <button
      onClick={()=> setOn(!On)}
      >
{On ? <FaToggleOn color="green" size={40} /> : <FaToggleOff color="gray" size={40} />}
   
   {/* {isLoggedIn && <JSx/>} */}
        
      </button>
    </div>
  )
}

export default ToggleSwithc
