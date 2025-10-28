import React from 'react'
import { forwardRef,useId,useRef } from 'react';

function Forwardrefs() {

const username=useRef(null);
const password=useRef(null);

const handleFormSubmit=(e)=>{
    e.preventDefault();
    console.log(username.current.value)
    console.log(password.current.value)
}


  return (
    <>
    <div>Forwardrefs</div>
    <form onSubmit={handleFormSubmit}>
    <BeforeReact label='username' ref={username}/>
    <BeforeReact label='password'  ref={password}/>

    <button type='submit'>Submit</button>
    </form>
    </>
  )
}

export default Forwardrefs
//before react 19 
// const BeforeReact=forwardRef((props,ref)=>{
//     const id=useId();

    
//     return(
//     <>
//     <label htmlFor={id}>{props.label} </label>
//     <input type='text' ref={ref}></input>
   
//     </>
//     )
// });


//after react 19
// const BeforeReact=(props)=>{
    const BeforeReact=({label,ref})=>{
    const id=useId();
    return(
    <>
    <label htmlFor={id}>{label} </label>
    <input type='text' ref={ref}></input>
   
    </>
    )
};