import React from 'react'
import {Bookmark} from 'lucide-react'

const card = (props) => {

    console.log(props.company)

  return (
   <div className='card'>
      <div>

        <div className='top'>
          <img src="https://th.bing.com/th/id/OIP.BHsDLmb5Z-pq2W2DwOaZCAHaGF?w=179&h=150&c=6&o=7&dpr=1.3&pid=1.7&rm=3" alt="" />
          <button>Save <Bookmark /> </button>
        </div>
        <div className='center'>

         <h3>{props.company} <span>{props.time}</span></h3>
          <h2>{props.post}</h2>
        <div className='tag'>
          <h4>{props.taga}</h4>
          <h4>{props.tagb}</h4>
        </div>

        </div>

      </div>
         
        <div className='bottom'>
            <div>
              <h3>{props.salary}</h3>
              <p>{props.location}</p>
            </div>
            <button>Apply Now</button>
        </div>
      </div>
  )
}

export default card
