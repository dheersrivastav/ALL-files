// import React, { useRef, useState } from 'react'

// function UseRefs() {
   


//     console.log(document.getElementById("username"))
// //    const username= document.getElementById("username")
// //    const password= document.getElementById("password")
//    const username=useRef(null)
//    const password= useRef(null)

//     const handleSubmit=(e)=>{
//         e.preventDefault()
//         console.log(username.current.value)

       
//     }
//   return (
//     <>
//     <div>UseRefs</div>

// <form onSubmit={handleSubmit}>
//     <input type='text' placeholder='write name' id='username' ref={username}></input>
//     <input type='text' placeholder='write name' id='password'  ref={password} ></input>
//     <button type='submit'>Submit</button>


//     </form>
//     </>
    
//   )
// }

// export default UseRefs

//useref is used in uncontrolled components for passing data and  not make any rerender not doing faltu things
//user ref means not re render anything
//forward ref means when data passing to child so not re render any thing so forward ref is used
//ref forward to parent to childs
import React, { useRef } from 'react'

function UseRefs() {

    const username=useRef(null)
    const password =useRef(null);

    const handleSubmit=(e)=>{
        e.preventDefault
        console.log(username.current.value,password.current.value)
       
    }
  return (
<>

<form onSubmit={handleSubmit}>
<input type='text' id='username' placeholder='write name' ref={username}></input>
<input type='password' id='password' ref={password}></input>
<button type='submit'>Submit</button> 
</form>
</>
  )
}

export default UseRefs