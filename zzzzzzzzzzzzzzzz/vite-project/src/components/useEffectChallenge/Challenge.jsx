import React, { useEffect, useState } from 'react'

function Challenge() {
const[count,setCount]=useState(0)
const[nam,setNam]=useState(false)

// useEffect(()=>{
//   const timer=setInterval(()=>{
//     setCount((prev)=>prev +1)
//   },1000)
//   return ()=>clearInterval(timer)
// })


useEffect(()=>{
console.log('❤️',count)
console.log('🤣',nam)

},[count])

  return (

    <>
    <div>Challenge</div>
    <p>{count}</p>
    <input type='text' placeholder='write name' name='nam' value={nam} onChange={(e)=>setNam(e.target.value)}></input>
    <button onClick={()=>setCount(count+1)}> Increament</button>
    </>



  )
}

export default Challenge