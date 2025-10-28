// import { useState } from "react"

// const State=()=>{
//     function handleClick(){
//         setCount(count +1)
//     }
//     const [count,setCount]=useState(0)
//     return(
//         <>
//   { console.log('parent component')}
        
//         <div className="flex justify-center items-center">
//         {/* <p>{count}</p> */}
//         <button onClick={handleClick}>Increament ME</button>
//         <Parrot count={count} />
//         </div>
//         </>
//     )
// }

// export default State

// function Parrot({count}){
//     return(
//         <>
//        { console.log('child component')}
// <button >{count}</button>

//         </>
//     )
// }



// import e from 'express'
import React, { useState } from 'react'

function State() {
    const[count,setCount]=useState(0)
    const[step,setStep]=useState('')

    const data=document.querySelector('#num').value
    console.log(data)
    

  return (
<> 

    <div>
<p>{count}</p>
<form onSubmit={handlesubmit}>
    <label htmlFor='text'>Name</label>
<input
type='text'
name='text'
id='num'
value={step}
// onChange={(e)=>setStep(e.target.value)}
>


</input>


<label htmlFor='phone'>Password</label>
<input
type='password'
name='phone'
id='num'
value={step}
// onChange={(e)=>setStep(e.target.value)}
>
</input>

  
    <div>
      <button onClick={()=>setCount(count+step)}  disabled={count>=100}>Increament</button>
      <button  onClick={()=>setCount(count-step)} disabled={count<=0}>Decreament</button>
      <button onClick={()=>setCount(0)}>Rest</button>
      <button type='submit'>Submit</button>
      </div>
      </form>
      
    </div>
    
    </>
  )
}

export default State



