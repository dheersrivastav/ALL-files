"use client";

import React, { useEffect, useState } from "react";
import Counter from "../Counter";
const url = "https://jsonplaceholder.typicode.com/posts";




function Page() {
  const [postdata, setPostData] = useState([]);
  useEffect(() => {
    const fectchData = async () => {
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);
      setPostData(data)
      return data;
    };
    fectchData();
  }, []);

  return (
    <>
      <div>page</div>
      <Counter/>
      {postdata.map((value)=>{
        return(
          <li>
            {value.body}
          </li>

        )
     
      })}
      <button onClick={() => alert("hi")}>Click me</button>
    </>
  );
}

export default Page;
