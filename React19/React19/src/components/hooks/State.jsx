import React, { useState } from 'react'

export function State() {

const[count,setCount]=useState(0)
console.log('Parent compo')
function handleClick(){
  
    setCount(count+1)
}
function Dec(){
    setCount(count-1)
}
  return (
   <>
   <p >{count}</p>
   <Rate count={count}/>
   <button className='flex justify-center items-center border ' onClick={handleClick}>Increament</button>
   
   <button className='flex justify-center items-center border ' onClick={Dec}>Decreament</button></>
  )
}
export default State
 
function Rate({count}){
    console.log('child compo')
    return(
        <h1> CHild Compoment-{count}</h1>
    )
}

