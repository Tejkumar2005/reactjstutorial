import React from 'react'

const card = (props) => {

    console.log(props);
  return (
     <div className="card">
        <img
          src="https://images.unsplash.com/photo-1764083029040-a803c4924d5b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8"
          alt="Profile Image"
          className="profile-img"
        />
        <h1>{props.user}</h1>
        <p>age:{props.age}</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>
  )
}

export default card
