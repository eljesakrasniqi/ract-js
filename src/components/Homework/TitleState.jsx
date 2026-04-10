import React, { useState } from "react";

function TitleState() {
  const [color, setColor] = useState("#db3434");
  const generateColor =()=>{
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setColor(randomColor);
  }
  return (
    <>
   <h2 style={{ color: color }} onClick={generateColor}>This is random color</h2>    
    </>
  );
}

export default TitleState;
