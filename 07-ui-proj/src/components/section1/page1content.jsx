import React from 'react'
import LeftContent from './leftcontent'
import RightContent from './rightcontent'

const Page1Content = (props) => {
  return (
    <div className="pb-16 pt-6 flex items-center gap-10 h-[90vh] px-8">
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  )
}

export default Page1Content
