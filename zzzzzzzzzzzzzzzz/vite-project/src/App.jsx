import { useState, version } from 'react'
import Design from './components/Design'
import Netflix from './components/Netflix'
import Net from './components/Net'
import EventPropagation from './components/EventProps'
import State from './components/State'
import StateProblem from './components/StateProblem'
import LiftingState from './components/LiftingState'
import ToggleSwithc from './components/ToggleSwithc'
import ShortCirulation from './components/shortCirulation'
import Registration from './components/Registration'
import Login from './components/login'
// import Contact from './components/Contact'
import Effect from './components/useEffectChallenge/useEffect'
import Challenge from './components/useEffectChallenge/Challenge'
import { NotFetchApi } from './components/useEffectChallenge/NotFetchApi'
import { Async } from './components/useEffectChallenge/Async'
import { Pokemon } from './components/Pokemon_react/Pokemon'
import UseRefs from './components/useRefs/UseRefs'
import Forwardrefs from './components/useRefs/Forwardrefs'
import { UserId } from './components/useRefs/UseId'
import ParentComponent from './components/Propdrilling'
import { BioProvider } from './components/ContextApi'
// import Home from './components/Home'
// import About from './components/About'
import { Reducer } from './components/UseReducer'
import ReactMemo from './components/MEMO/ReactMemo'
import UseCallback from './components/MEMO/UseCallback' 
import {createBrowserRouter,createRoutesFromElements,Route,RouterProvider} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Movie from './pages/Movie'
import Error from './pages/Error'
import AppLayout from './components/Layouts/AppLayout'
import getApiData from './api/getApiData'
// import { createBrowserRouter,RouterProvider } from 'react-router-dom'



function App() {

  const router=createBrowserRouter([
    {
      path:'/',
      element:<AppLayout/>,
      errorElement:<Error/>,
      children:[
        {
          path:'/',
          element:<Home/>
        },
        {
          path:'/about',
          element:<About/>
        },
        {
          path:'/contact',
          element:<Contact/>
        },
      
        {
          path:'/movies',
          element:<Movie/>,
          loader:getApiData,
        },
      ]
      
    },

    // {
    //   path:'/',
    //   element:<Home/>
    // },
    // {
    //   path:'/about',
    //   element:<About/>
    // },
    // {
    //   path:'/contact',
    //   element:<Contact/>
    // },
  
    // {
    //   path:'/movie',
    //   element:<Movie/>
    // },
    
  ])

  //both ares same


  // const router=createBrowserRouter(
  //   createRoutesFromElements(
  //     <Route>
  //       <Route path='/' element={<Home/>}/>
  //       <Route  path='/about' element={<About/>}/>
  //       <Route  path='/contact' element={<Contact/>}/>
  //       <Route  path='/movie' element={<Movie/>}/>
  //     </Route>
  //   )
  // )


  return (
    <>
    {/* <div className='max-w-[1320px] mx-auto grid p-5 gap-3'> 
    <img src='/img.jpg'></img>
    <h1>Name:Queen of Tears</h1>
    <p>Rating:8.2</p>
    <p>Summary :
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque, cum?</p>
   
    </div> */} 
{/* <Netflix/>
<Net/> */}

    {/* <Design/>
    <Design/>
    <EventPropagation/> */}
    {/* <State/> */}
    {/* <StateProblem/>
    <LiftingState/>
    <ToggleSwithc/>
    <ShortCirulation/> */}
    {/* <Design/> */}
     {/* <Registration/> */}
     {/* <Login/>
    <Contact/>
    <Effect/>
    <Challenge/> */}
    {/* <NotFetchApi/> */}
    {/* <Async/> */}
    {/* <Pokemon/> */}
    {/* <UseRefs/> */}
    {/* <Forwardrefs/> */}
    {/* <UserId/> */}
    {/* <ParentComponent/> */}


    {/* <BioProvider>
      <Home/> 
      <About/>
    </BioProvider>
    <Reducer/> */}
{/* 
    <ReactMemo/>
    <UseCallback/> */}
<RouterProvider router={router}/>
 
    </>
  
  )
}

export default App


// const Design=()=>{
//   return(
//     <div className='max-w-[1320px] mx-auto grid p-5 gap-3'> 
//     <img src='/img.jpg'></img>
//     <h1>Name:Queen of Tears</h1>
//     <p>Rating:8.2</p>
//     <p>Summary :
//     Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque, cum?</p>
   
//     </div>

//   )
// } 