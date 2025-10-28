import React from 'react'

function Design() {
const name='Queen of Tearss'
const age=17;

const watching=()=>{
    if(age>=18) "watch now";
    return "not available"
}
const hello=()=>{
    const genre='mondy call'
    return genre;
    alert('function called')
}
  return (
    <div className='max-w-[1320px] mx-auto grid p-5 gap-3'> 
    <img src='/img.jpg'></img>
    <h1>Name:{name}</h1>
    <p>Rating:8.2</p>
    <p>Summary :
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque, cum?</p>
   <p>Call:{hello()}</p>
  {/* <button>{age>=18 ?"watch now":"unavailable"}</button> */}
  <button>{watching()}</button>
    </div>





  )

}

export default Design
