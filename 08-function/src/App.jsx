import React from 'react'

const App = () => {

 function btnclick(){
  console.log('button is clicked')
 }

 function mouseEnter(){
  console.log('Mouse Entered')
 }

 function iputchange(){
  console.log('user is typing')
 }

 const pageScrolling = ()=>{
  console.log('page scrolling...')
 }
  return (
    <div>
      <h1>hello, tej</h1>

      <button onMouseEnter={mouseEnter} onClick={btnclick} >change user</button>
      <button onMouseEnter={mouseEnter}>mouseene</button>

      <button onClick={function(){
        console.log('hello guys');
      }}>Click here</button>

      <div>
        <input onChange={function(elem){
          console.log(elem.target.value);
        }} type="text"
           placeholder='EnterName' />
      </div>


      <div className='box'>
          <div onMouseMove={()=>{
            console.log('elem.clientY')
          }}></div>
      </div>

      <div onWheel={pageScrolling}>
          <div className='page1'></div>
          <div className='page2'></div>
          <div className='page3'></div>
      </div>
    </div>
  )
}

export default App
