import React, { useState } from 'react'

function countNum() {


  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [num,setNum]=useState(0);
  return (
   <div>
     <div>count:-{num}</div>
    <button onClick={()=>setNum(num+1)}>+</button>

    <button onClick={()=>setNum(num-1)}>-</button>
   </div>
  )
}

export default countNum