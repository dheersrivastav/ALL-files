import React from 'react'

function Profile() {
  return (
    <>

      <ProfileCards
      name="dheer"
      age={21}
      greeting={
        <div>
<strong>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corrupti, nostrum.</strong>

</div>
      }
      /> 

   <p>Hobbies:Reading,Hiking</p>
   <button>Contact</button>
    </>
  )
}

export default Profile


function ProfileCards({name,age,greeting,children}){
    //const {name,age,greeting,children}=props
    return(
        <>
        {/* <h1>Welcome to ProfileCard Page</h1>
        <p>{props.name}</p>
        <p>{props.age}</p>
        <p>{props.greeting}</p>
        <p>{props.children}</p> */}

<h1>Welcome to ProfileCard Page</h1>
        <p>{name}</p>
        <p>{age}</p>
        <p>{greeting}</p>
        <p>{children}</p>

        </>
       
    )
}
