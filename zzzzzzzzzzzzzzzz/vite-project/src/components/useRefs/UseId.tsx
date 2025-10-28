// import React,{useId} from "react"

// export const UserId=()=>{
//     const usernameId=useId();
//     const emailId=useId();
//     const passwordId=useId();

//     return (
//         <>
//         <form>
     

//         <label htmlFor={usernameId}>UserName</label>
//         <input type="text" id={usernameId} name="username"></input>
        
//         <label htmlFor={passwordId}>Password</label>
//         <input type="text" id={passwordId} name="username"></input>

//         <label htmlFor={emailId}>Email</label>
//         <input type="email" id={emailId} name="email"></input>
//         <button type="submit" >Submit</button>
//         </form>

//          </>

//     )
// }


import React,{useId} from "react"

export const UserId=()=>{
    const id=useId();
 

    return (
        <>
        <form>
     

        <label htmlFor={id + "usernameId"}>UserName</label>
        <input type="text" id={id + "usernameId"} name="username"></input>
        
        <label htmlFor={id +"passwordId"}>Password</label>
        <input type="text" id={id +"passwordId"} name="username"></input>

        <label htmlFor={id +"emailId"}>Email</label>
        <input type="email" id={id +"emailId"} name="email"></input>
        <button type="submit" >Submit</button>
        </form>

         </>

    )
}



