import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'

const App = () => {

  const users=[
    {
      img:'https://images.unsplash.com/photo-1533227108549-141c400ed488?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29ya2luZyUyMHByb2Zlc3Npb25zfGVufDB8fDB8fHww',
      intro:'',
      color:'lightseagreen',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1709715357520-5e1047a2b691?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZW50cmVwcmVuZXVyc2hpcHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      color:'#1E293B',
      tag:'Underserved'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1675713554352-e3351772eadd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZW50cmVwcmVuZXVyc2hpcHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      color:'gray',
      tag:'Underbanked'
    }
  ]
  return (
  <div>
   <Section1 users={users}/> 
   <Section2 />
 </div>
  )
}

export default App
