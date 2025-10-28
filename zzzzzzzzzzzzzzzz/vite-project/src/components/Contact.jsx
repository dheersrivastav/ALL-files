import React, { useEffect, useState } from 'react'

function Contact() {

// const[username,setUsername]=useState('')
// const[password,setPassword]=useState('')
// const[message,setMessage]=useState('')

const[user,setUser]=useState({
    username:"",
    password:"",
    message:""
})

const handleSubmit=(e)=>{
    const{name,value}=e.target;
//   e.target.value;

  setUser((prev)=>({...prev,[name]:value}))


}




const handleFormSubmit=(e)=>{
    e.preventDefault();
    
// const formData={
//     username,
//     password,
//     message,

    
// }
// console.log(formData)
console.log(user)
}


  return (
   <>
   <div className='flex mt-5 justify-center items-center gap-1.5 bg-slate-700'>

<form onSubmit={handleFormSubmit}>

<label htmlFor='username'>Username</label>
&nbsp;
{/* <input type='text' name='name' placeholder='write username' value={username} onChange={(e)=>setUsername(e.target.value)}></input> */}
<input type='text' name='username' placeholder='write username' value={user.username} onChange={handleSubmit}></input>

<br></br>


<label htmlFor='password'>Password</label>
&nbsp;
{/* <input type='text' name='name' placeholder='write username' value={password} onChange={(e)=>setPassword(e.target.value)}></input> */}
<input type='text' name='password' placeholder='write username' value={user.password} onChange={handleSubmit}></input>


<br></br>


<label htmlFor='message'>message</label>
&nbsp;
{/* <textarea value={message} onChange={(e)=>setMessage(e.target.value)}>HII</textarea> */}
<textarea name='message' value={user.message} onChange={handleSubmit}>HII</textarea>


<br></br>

<button type='submit'>Submit</button>
</form>




   </div>
   
   
   
   </>
  )
}

export default Contact