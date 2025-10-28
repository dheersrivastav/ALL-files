export const Event =()=>{
const  handleClick =()=>{
    alert('JI hajoor')
}

const Click=()=>{
    alert('yes yes yes yes yes')
}

    return(
        <>
        <Child  handleClick={handleClick} Click={Click} />
        </>
    )
}


const Child=({handleClick,Click})=>{
    return (
        <>
        <button className="m-8" onClick={handleClick}>Click ME</button>
        <button className=" m-3" onClick={()=>Click()}> ME</button>
        <button className=" m-3">Nothing</button>
        </>
    )
}