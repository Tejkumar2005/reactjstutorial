import React, { useState } from 'react'

const App = () => {
  const [num, setNum] = useState({ user: 'tej', age: 20 })
  const [nume, seetNum] = useState([10, 20, 30, 40])

  const btnclicked = () => {
    const newNum = { ...num, user: 'Aman' }
    setNum(newNum)
  }

  const butnClicked = () => {
    const neeNum = [...nume]   // copy array
    neeNum.push(99)            // add value
    seetNum(neeNum)            // update state
  }

  return (
    <div>
      <h1>{nume.join(', ')}</h1>
      <h1>age of {num.user} & {num.age}</h1>

      <button onClick={btnclicked}>Change User</button>
      <button onClick={butnClicked}>Add Number</button>
    </div>
  )
}

export default App
