import React from 'react'

function Net() {
  return (
   <>
   <Call 
   name="dheer"
   age="23"
   gender="male"
   
   >

    Hobbies:neha playing
    </Call>
   
   </>
  )
}

export default Net

function Call(props){
    return(
        <>
        <p>{props.name}</p>
        <p>{props.age}</p>
        <p>{props.gender}</p>
        <p>{props.children}</p>


        
        </>
    )
}
