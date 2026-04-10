import React from 'react'

function RenderList() {
    const sports = ["football", "basketball", "golf"];
    const numbers = [1,2,3,4];
  return (
    <div>
        <ul>
            {
                sports.map((sport, index) =>(
                    <li key={index}>{sport}</li>
                ))
            }
        </ul>
        <ul>
            {
                numbers.map((number, index) =>(
                    <li key={index}>{number}</li>
                ))
            }
        </ul>
    </div>
  )
}

export default RenderList