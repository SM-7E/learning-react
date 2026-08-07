  import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'
  
  function Page1Content() {
    return (
      <div className=' px-13 py-16 gap-6  h-[90vh] flex items-center justify-between '>
        
        <LeftContent/>
        
        <RightContent/>

      </div>
    )
  }
  
  export default Page1Content