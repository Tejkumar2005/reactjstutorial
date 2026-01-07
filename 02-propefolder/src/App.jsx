import React from 'react'
import Card from './components/card'

const App = () => {


  return (
    <div className='parent'>
      <Card user='tej' age={19}/>
      <Card user='samarth' age={29}/>
      <Card user='anurag' age={39}/>
    </div>
  )
}

export default App
