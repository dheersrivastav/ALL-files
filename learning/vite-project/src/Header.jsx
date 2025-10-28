import React, { useState } from "react";


function Header({infos, name ,children}) {

const handleClick =()=>{
    alert("ka ho bhaiya thik bani na")
}

const[show,setShow] =useState(false)
const[modal,setModal]= useState(false)
const[menuStatus, setMenuStatus]=useState(false)



  return (

  




    <div>
<div>
    
<button>&#9776;</button>
    <ul className="max-w-1320px h-100bh mx-auto  m-8 p-8  -Left-100%">
        <div className=" bg-yellow-400 list-style:none p-9">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
        <li>Home</li>
        <li>Careers</li>
        </div>
    </ul>
</div>



      <h1> Header Parts</h1>
      {children}
      <p>welcome to {infos} {name}</p>


<button className=" mt-4 text-2xl mb-4 ml-50 p-8 border-3 bg-red-400" onClick={()=>setShow(!show)}>{(show) ? <p className="text-red text-center">sone do bhai</p> :""}</button>

      <button className=" mt-4 text-2xl mb-4 ml-50 p-8 border-3 bg-red-400" onClick={handleClick}>Click me</button>
    </div>
  )
}

export default Header

