import React from 'react'
import { MoveRight } from 'lucide-react'

const RightCardContent = (props) => {
  return (
    <div className="absolute inset-0 p-8 flex flex-col justify-between">
      <h2 className="bg-white rounded-full h-8 w-8 text-lg font-semibold flex items-center justify-center">
        {props.id+1}
      </h2>

      <p className="text-xl mt-40  text-gray-50 leading-relaxed">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit.
        Aspernatur sapiente officiis laborum incidunt quia veritatis
        dignissimos culpa obcaecati, ipsa minus?
      </p>

      <div className="flex justify-between items-center">
        <button style={{background:props.color}} className=" text-white font-medium px-8 py-3 rounded-full">
          {props.tag}
        </button>
        <button style={{background:props.color}} className=" text-white p-2 rounded-full">
          <MoveRight />
        </button>
      </div>
    </div>
  )
}

export default RightCardContent
