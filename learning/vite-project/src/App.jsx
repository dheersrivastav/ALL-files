
import './App.css'
import Header from './Header'
import Footer from './Footer'
import React from 'react'
import { blog } from './blog' 

function App() {
// let name='dheer'
// let l=[10,20,30,40]
// let obj={
//   'age':34,
//   'name':"dheer"
// };

// let status= true;



  return (
  <div>
    {/* Welcome on youtube channel
    {name}
 { l.map((v)=>{
    return(
      <p>
        {v}
      </p>
    )
 })} */}

 {/* <p>
  {obj.name}
  {obj.age}
 </p> */}

{/* {(status) ?<h1 >jai ho bhai</h1>
:""} */}


<Header infos='jaunpur' name='raja'>
<i class="fa-regular fa-user"></i>
Children babu ki hall ba sb thk baani na
</Header>


{blog.map((v,i)=>{
             return(
              <Card  pitems={v} key={i}/>
             )
          })
          }
<Footer/>
  </div>
      
  )
}

export default App


function Card({pitems}){
  return(
    <div class=" grid grid-cols-2  justify-center items-center ">
    
        <div class="max-w-[1320px] mx-auto    gap-5  ">
         <div class=" shadow-xl    text-center">
         

            <img class="rounded-xl  w-full hover:scale-175" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyIL8qWG9pgULibZR2TCeuV1th4qawjrl6oijkv0T0lT89Ml4KRmeECUnQYYcY2lRjEVg&usqp=CAU">
       </img> </div> 
       <p class=" ">{pitems.id}</p>
            <p class=" ">{pitems.title}</p>
            <p class=" ">{pitems.body}</p>
            <i class="fa-regular fa-user"></i>
            <p class="">Rs. 8000/</p>
        
     </div>
  </div>
  )
}