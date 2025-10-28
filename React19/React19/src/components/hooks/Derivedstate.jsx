import React, { useState } from 'react'

export function Display() {  ///-derived state hai bhai ye concept

const[user,setUsers]=useState([

    {name:"alice" , age:2},
    {name:"alic" , age:35},
    {name:"ali" , age:25},
    {name:"al" , age:20},

])
// console.log(user)
const userCount= user.length;
// const avg= user.reduce((accm,value)=>accm+value,0)/userCount
const nam= user.reduce((accm,value)=>accm+value.age,0)/userCount
  return (
   <>
   <ul>
           {user.map((value,i)=>{
return(
    <li key={i}> 
<p>{value.name} -{value.age}years old</p>
    </li>
)

           })}
   </ul>

   <p>Total Users:{ userCount}</p>
   <p>Average Users:{nam}</p>
   
   </>
  )
}
export default Display
