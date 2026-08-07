import React from 'react'
import TextContent from './TextContent'
import Arrow from './Arrow'

function LeftContent() {
  return (
    <div className='h-full w-1/3 px-13 py-6 bg-white flex flex-col justify-between '> 
       
       <TextContent/>
        <Arrow/>
        
        </div>
  )
}

export default LeftContent
