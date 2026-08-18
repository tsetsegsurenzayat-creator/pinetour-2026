"use client";

import {useState} from "react";


export default function toggle() {
    const [dark, setDark] = useState(false);

    const handleToggle =() => {
      setDark(prev=>!prev)
    //    console.log(")
    } 
   return (
       <div style={{width:"1200px" , height :"1000px" , backgroundColor: dark ? "black" : 'white', display: 'flex', justifyContent:'center', alignItems:'center'}}>
          <button style={{border: '1px solid', borderRadius:'10px' ,padding: '4px',  color: dark ? "white" : "black" }} onClick={handleToggle}>switch</button>
       </div>
   )
}