import React, { useEffect, useState } from 'react'

function APIcall() {
    const [data,setData]=useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then((res)=>res.json())
        .then((json)=>setData(json))
        .catch((error)=>{
            console.log("Error fetching:-", error);
        })
    },[]);
  return (
    <div>
        <h1>Api Call</h1>
        <ul>
            {
                data.slice(0,4).map((user)=>(
                    <li key={user.id}>
                        {user.name}
                    </li>
                ))
            }
        </ul>
    </div>
  )
}

export default APIcall