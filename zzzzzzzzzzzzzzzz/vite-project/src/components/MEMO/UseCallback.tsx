//useMemo is used for optimising value
//use call back is used foroptimising functions of expensive calculations
//if not use callback then reference create in memorey then we get so //alwasy object recreate


import React, {memo, useCallback, useState } from 'react'

export function UseCallback() {
    const[count,setCount]=useState(0);

    const Button = memo(({ onClick, children }) => {
      console.log(`Rendering button: ${children}`);
    
      return (
        <button
          className={`text-black mb-4 py-2 px-5 ${
            children === "Increment" ? "bg-green-400" : "bg-red-400"
          }`}
          onClick={onClick}
        >
          {children}
        </button>
      );
    });


  //  const increament=()=>{
  //   setCount((preCount)=> preCount +1)
  //  }

   const increament=useCallback(()=>{
    console.log("increament inside")
    setCount((preCount)=> preCount +1)
   })

    // const Decreament=(()=> setCount((prevCount)=>prevCount-1))
    const Decreament=useCallback(()=>{
      console.log("increament inside")
      setCount((preCount)=> preCount -1)
     })
  


  return (
    <>
    <h1>Count:{count}</h1>
    <button onClick={increament}> Increament</button>
    <button onClick={Decreament}> Decreament</button>
    </>
  )
}

export default UseCallback