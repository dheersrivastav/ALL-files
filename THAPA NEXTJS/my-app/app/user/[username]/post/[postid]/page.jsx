
"use client"

import { use } from "react"

const SingleProfile =(props)=>{
    const user= use(props.params)
    console.log(user)
    return (
        <div>
            
            <h1>Welcome to profile</h1>
            <p>user:{user.username} , postId:{user.postid}</p>
        </div>
        
    )
}
export default SingleProfile

// const SingleProfile =async(props)=>{
//     const user = await props.params
//     console.log(user)
//     return (
//         <div>
            
//             <h1>Welcome to profile</h1>
//             <p>user:{user.username} , postId:{user.postid}</p>
//         </div>
        
//     )
// }
// export default SingleProfile