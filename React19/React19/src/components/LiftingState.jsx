import { useState } from "react"

const LiftinState=()=>{
    const[input,setInput]=useState('')
    return(
        <>
        <p>Lifting</p>

        <InputComponent value={input} setInput={setInput}/>
        <DisplayComponent value={input} />
        
        </>
    )
}
const InputComponent=({input,setInput})=>{
    // const[input,setInput]=useState('')
    return(
        <>
        <input
        placeholder="write something"
        value={input}
        onChange={(e)=> setInput(e.target.value)}
type="text"
        >
    
        </input>
     
        </>
    )
}

const DisplayComponent=({value})=>{
    return (
        <>
        <p>The same upper value is printing here:{value}</p>
     
        </>
    )
}

export default  LiftinState;

 