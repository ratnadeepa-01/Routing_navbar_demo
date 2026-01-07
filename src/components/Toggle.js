import React, { useState } from 'react'

function Toggle() {
    const [show,setMode]=useState(true);
    const themeStyle={
        backgroundColor:show?'#fff':'#000',
        color:show?'#000':'#fff',
        height:'100vh'
    }
    const buttonStyle={
        transition:'all 0.5s ease',
         backgroundColor:show?'#090909ff':'#f2ececff',
        color:show?'#e7e0e0ff':'#050505ff',
        borderRadius:'20px',
        cursor:'pointer'
    }
  return (
    <div style={themeStyle}>
        <h2>{show?'Lightmode':'Darkmode'}</h2>
        <button onClick={()=>setMode(!show)} style={buttonStyle}>switch to {show?"Dark":"Light"}</button>
    </div>
  )
}

export default Toggle