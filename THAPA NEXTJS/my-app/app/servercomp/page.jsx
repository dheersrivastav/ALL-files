

const url = "https://jsonplaceholder.typicode.com/posts";


const Page=async()=>{
  const res = await fetch(url);
  const data = await res.json();
  console.log(data);

  return (
    <>
      <div>page</div>
      {data.map((value)=>{
        return(
          <li>
            {value.body}
          </li>
        )
      })}
      
    </>
  );

}
export default Page;