import React, { useState } from 'react'

function Counter() {
    const[count,setCount]=useState(0);
    const click=()=>{
        setCount(count+1);
    }
    const click2=()=>{
        if(count>0)
        setCount(count-1);
    }
  return (
    <div >
    <center>
     <button className="plus" onClick={click}>increment</button>
     <p>count: {count}</p>
     <button className="minus" onClick={click2} disabled={count===0}>decrement</button>
     </center>
    </div>
  )
}

export default Counter
