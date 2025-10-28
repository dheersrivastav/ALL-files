import { useState } from "react"


const Login=()=>{
    const[user,setUser]=useState({
        name:"",
        password:""

    })
    // const[name,setName]=useState('')
    // const[password,setPassword]=useState('')

    const handleChange=(e)=>{
//    setName(e.target.value)
//    setPassword(e.target.value)

    const{name,value}=e.target;
    setUser((prev)=>({...prev,[name]:value}))
    
    


    }



    const handleSubmit=(e)=>{
        e.preventDefault();
console.log(user)

// const loginData={
//     user,
//     password
// }
    }


    return(

        <>
    
        <div className="flex justify-center items-center bg-gray-500">

        <form onSubmit={handleSubmit}>
         <label htmlFor="name">Name</label>
         &nbsp;
         <input type="text" name="name" value={user.name} placeholder="Enter name" onChange={handleChange} ></input>


         <label htmlFor="password">Password</label>
         &nbsp;
         <input type="password" name="password" value={user.password} placeholder="Enter password" onChange={handleChange}></input>

         <button type="submit">Submit</button>

         </form>
         </div>

        </>
    )
}

export default Login;