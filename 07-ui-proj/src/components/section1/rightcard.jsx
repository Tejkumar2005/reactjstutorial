import React from 'react'
import RightCardContent from './rightcardcontent'

const RightCard = (props) => {
  return (
    <div className="relative shrink-0 w-70 h-full overflow-hidden rounded-[40px]">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt=""
      />
      <RightCardContent tag={props.tag} id={props.id} color={props.color}/>
    </div>
  )
}

export default RightCard
