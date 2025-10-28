import React from 'react'
import Header from './Header'
import Footer from './Footer'
import About from '../../pages/About'
import { Outlet,useNavigation } from 'react-router-dom'


function AppLayout() {
  const navigation=useNavigation();
  console.log(navigation)

  if (navigation.state === "loading") return <h1>Loading...</h1>;
  return (
    <>
    
    <Header/>
    {/*<About/> */}
    <Outlet/>
    <Footer/>
    
    </>
  )
}

export default AppLayout