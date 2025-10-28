// import axios from "axios"


// const config=()=>{

//     const data=  axios.create({
//         baseURL:"https://jsonplaceholder.typicode.com/"
//     })

      
   
// export const getPost=()=>{
//   return  api.get('/posts')
// }

// }

import axios  from "axios"


const api=axios.create({
    baseURL:"https://jsonPac"
}) 


 export const getPost=()=>{
    return api.get('/posts')
}











