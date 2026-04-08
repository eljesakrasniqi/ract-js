import React, { useState } from 'react'

function InputState() {
    const [name, setName] = useState("");
  return (
 <>
    <input 
    onChange={(event)=>{setName(event.target.value)}}
    type="text" 
    />
    <p>{name}</p>
    <p>{name.length}</p>
 </>

  );
}

export default InputState