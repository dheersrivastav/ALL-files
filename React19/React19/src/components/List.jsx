
const List=(props)=>{
    const {data}=props
    // const id,img_url,rating}=props.data
    console.log(props)
// const rate={data.rating >= 8.5 ? "bg-green-400 rounded-md":" bg-red-500"}
 function handleButtonClick(){
    alert("ji btahe")
 }
        return(
        <div className=" grid m-4  border border-black gap-3 shadow-2xl broder:shadow-md transition-transform duration-200  hover:scale-x-75  ">
             <li className="text-center" >
            <img className="w-full  transition-transform duration-100 hover:scale-100" src={data.img_url} alt='data.id' height="40%" width="40%"/>
            <p className=" font-bold">Rating: <span className={data.rating >= 8.5 ? "bg-yellow-400  rounded-md":" bg-red-500 rounded-md"}> {data.rating}</span> </p>
            <p className="font-semibold text-gray-600">{data.description}</p>
            <p>{data.genre}</p>
            <p>{data.cast}</p>
            <a href={data.watch_url} target='_blank'>
            <button  onClick={()=> handleButtonClick()} className="font-bold text-sm border rounded-md m-2   "><span className={data.rating >=8.5 ? "bg-yellow-400  ":"bg-red-500"}>Watch Now</span></button>                 
            </a>
            </li>
            </div>          
        )
}
export default List;

