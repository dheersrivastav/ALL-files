import { useState } from 'react'
import NetflixSeries from './components/NetflixSeries'

import Profile from './components/profile'
import { Event } from './components/EvenHanling'
import EventPropagation from './components/EventPropagation'
import State from './components/hooks/State'
import Display from './components/hooks/DerivedState'
import LiftinState from './components/LiftingState'
import ToggleSwitch from './components/ToggleSwitch'
import Todo from './components/Todo/Todo'
import AnimatedCircleCarousel from './components/keys'


function App() {
  const [count, setCount] = useState(0)
  // function handleClick(){
  //   setCount(count +1)
  // }

  // const name='raju'

  const arr=[3,4  ]
  return  ( 
    <>
    <div>
      <p>{!arr.length&& "not student found" }</p>
      <p>No of Students:{arr.length}</p>
      {/* <p>{count}</p> */}
      {/* <p>{name}</p> */}
      {/* <button onClick={handleClick}>CLick Me</button> */}

      <h1>Welcome to New Projects</h1>
      {/* <p>hi Hor are you</p> */}
      </div>
      {/* <Header/> */}
      {/* <Profile/> */}
{/* <NetflixSeries/> */}
{/* <Event/>
<EventPropagation/> */}
{/* <State/>
<Display/> */}
{/* <LiftinState/> */}
{/* <ToggleSwitch/> */}
<Todo/>

< AnimatedCircleCarousel/>









{/* <NetflixSeries/>
<NetflixSeries/>
<NetflixSeries/> */}
{/* <Footer/> */}
    
    </>
  )
}

export default App

// const NetflixSeries =()=>{
// const apple='Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quae, vel.'
// const name='Clother of Roadster'
// const price='>Rs. 8000/'
// const age=20

// let can= "not available"
// if(age >=10) can= "watch out"


 
// const homeGenre=()=>{
// const genre='lover of coders freinds'
// return genre
// }

//   return(
//   <div class="">
     
//         <img  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyIL8qWG9pgULibZR2TCeuV1th4qawjrl6oijkv0T0lT89Ml4KRmeECUnQYYcY2lRjEVg&usqp=CAU" height='50%' width='50%'>
//    </img> 
//    <p class=" ">{3+5}</p>
//         <p>{name}</p>
//         <p>{apple}</p>
//         <p>{price}</p>
//         <p>{homeGenre()}</p>
//         <button>{age <= 18 ? "Not Eligible":"Watch Now"}</button>
//         <button>{can}</button>
      
// </div>
//   )
// }





