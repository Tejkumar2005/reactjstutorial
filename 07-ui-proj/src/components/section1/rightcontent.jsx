import React from 'react'
import Rightcard from './rightcard'

const RightContent = (props) => {
  return (
    <div id='right' className="h-full flex overflow-x-auto flex-nowrap gap-10 w-2/3">
      {props.users.map((user, index) => {
        return (
          <Rightcard
            key={index}
            id={index}
            color={user.color}
            img={user.img}
            tag={user.tag}
          />
        )
      })}
    </div>
  )
}

export default RightContent
