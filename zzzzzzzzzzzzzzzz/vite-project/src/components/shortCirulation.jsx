import React, { useState } from 'react'

function shortCirulation() {
    const[isLoggedIn,setLoggedIn]=useState(true)
    const[user,setUser]=useState("")
  return (
<>

<div className='flex justify-center items-center gap-5'>
  {isLoggedIn &&  <p>You are logged in</p>}
  {/* {user ? `hello ${user}`:"you are loggd in"}  */}
{user &&  <p>Welcome to pages</p> 

}

</div>


    <div className='flex justify-center mt-3 items-center gap-5'>
      <button  onClick={()=>setLoggedIn(!isLoggedIn)}  className='border p-4   bg-amber-400  border-8'>Login</button>
      <button  onClick={()=>setUser(true)}  className='border p-4  bg-amber-400  border-8'>Login</button>
      <button  onClick={()=>setUser("")}  className='border p-4  bg-amber-400  border-8'>Clear</button>
    </div>

    </>
  )
}
export default shortCirulation       
