import React from 'react'
import { useState } from 'react'

function ToggleSwitch() {
    const [isOn,setIsOn]=useState(false)

    function handleSwitch(){
        setIsOn(!isOn)
        
    }

  return (
   <>
  <div
      className={`border border-black h-14 w-32 rounded-full flex items-center px-1 transition-all duration-300 cursor-pointer ${
        isOn ? "bg-green-500" : "bg-red-500"
      }`}
      onClick={handleSwitch}
    >
      {/* On/Off Text */}
      <span
        className={`absolute w-full text-center text-white font-bold transition-opacity duration-300`}
      >
        {isOn ? "On" : "Off"}
      </span>

      {/* Toggle Button */}
      <div
        className={`h-12 w-12 bg-white rounded-full shadow-md transition-transform duration-300 ${
          isOn ? "translate-x-16" : "translate-x-0"
        }`}
      ></div>
    </div>
   
   </>
  )
}

export default ToggleSwitch
