import React, { useState } from 'react'
import Button from '../ui/button'
// import e from 'express'

function Todo() {
    const[inputvalue,setInputValue]=useState("")
    const[task,setTask]=useState([])
    function handleButton(e){
       setInputValue(value)
       console.log(e.target.value)

    // e.preventDefault()
    }
    function handleFormSubmit(e){
   e.preventDefault()
   if(!inputvalue) return;
   if(task.includes(inputvalue)) {
    setInputValue("")

    return;
   }
        setTask((prev)=> [...prev,inputvalue])
        setInputValue("")
   
}
  



  return (
    <>
    <div className='  mx-auto'>
        <header className='text-center'>
        <h1>Todo List</h1>
        </header>
        <section className='flex justify-center '>
            <form onSubmit={handleFormSubmit} >
            <input  className=" border border:bg-black h-11 shadow-xl "type="text" placeholder='write something' autoComplete='off' value={inputvalue} onChange={(event)=>setInputValue(event.target.value)}/>
            
            </form>
            <Button onClick={handleButton} >Add Todo</Button>
        </section>


        <section>
            <ul>
                {task.map((v)=>{
                    return(
                        <li>
                            <p></p>
                        </li>
                    )
                })}
            </ul>
        </section>


    </div>
    
    </>
  )
}

export default Todo
