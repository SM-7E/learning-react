import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { SketchPicker } from "react-color";

function App() {
   const [color, setColor] = useState("olive")

  return (
    <div className="w-full h-screen duration-200" 
   style={{backgroundColor : color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12  inset-x-0 px-2">

      <div className='  flex flex-wrap shadow-2xl justify-center gap-6 bg-white  items-center px-6 py-5  rounded-3xl'>
       
        <button
        onClick={()=> setColor("red")}
         className='outline-none px-4  text-3xl rounded-full px-4 py-2 text-white ' 
        style={{backgroundColor:"red"}}>
          Red
        </button>


        <button 
        onClick={()=> setColor("green")}
        className='outline-none px-4 text-3xl rounded-full px-4 py-2 text-white ' 
        style={{backgroundColor:"green"}}>
          Green
        </button>


        <button 
        onClick={()=> setColor("blue")}
        className='outline-none px-4  text-3xl rounded-full px-4 py-2 text-white ' 
        style={{backgroundColor:"blue"}}>
          Blue 
        </button>
     <button>

      Pick your Fav Color 
        <SketchPicker
          color={color}
          onChange={(updatecolor  ) => setColor(updatecolor.hex)}
       / >
        
</button>
       

         </div>
      </div>
    </div>
  )
}

export default App
