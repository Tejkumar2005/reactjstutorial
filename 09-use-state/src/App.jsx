import React, { useState } from 'react'
import Counter from './components/counter'

const App = () => {

 const[num, setNum]= useState(10);
 const[userName, setuserName]=useState('aman')
 const[userArr,setArr] = useState([10,20,30,40,50])

 function changeNum() {
  setNum(30)
  setuserName('tej')
  setArr([50,40,30,20,10])
 }

 
  return (
    <div>
      <h1>Value of {userName} is {num} <br /> the arr is {userArr} </h1>
      <button onClick={changeNum}>Click</button>
      <Counter />
    </div>
  )
}

export default App
