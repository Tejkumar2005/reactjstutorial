import React from 'react'

const App = () => {

  // localStorage.setItem('user','Sarthak')

  const useer={
    user:'tej',
    age:18,
    city:'Bhopal' 
  }
    localStorage.setItem('user',JSON.stringify(user))
    const usser=JSON.parse(localStorage.getItem('usser'))

  const age = localStorage.getItem('age')
  const user = localStorage.getItem('user')

  console.log(age,user);
  return (
    <div>
      app
    </div>
  )
}

export default App
