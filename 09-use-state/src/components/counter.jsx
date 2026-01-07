import React, { useState } from 'react'

const counter = () => {
    const [num, setNum] =useState(0)

    function increaseNum(){
        setNum(num+1)
    }

     function decreaseNum(){
        setNum(num-1)
    }

    function jumpby5(){
        setNum(num+5)
    }
  return (
    <div>
        <h1>{num}</h1>
      <button onClick={increaseNum}>increases</button>
      <button onClick={decreaseNum}>decreases</button>
      <button onClick={jumpby5}>jumpby5</button>
    </div>
  )
}

export default counter
