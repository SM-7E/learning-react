import {useState} from 'react'
import './App.css'

function App() {

  let [counter , setCounter] = useState(0) 


  /* useState(need to give default value) , & useState gives - an array [] in which the first one will be the counter at 0th index and 1st index - it will give Function 
  
  in simple term - from above ex - setCounter is a method which will control counter 
  
  */


  const addValue = () => {
    console.log('Function working', counter);

   /* counter = counter + 1 ; 
    setCounter(counter) OR  */ 

    setCounter(counter + 1 )
  }

  return (
    <>
    
     <h1> im here guys </h1>
    
     <h2> Counter : {counter} </h2>

    <button onClick={ addValue }>Increase Count</button>
    <br></br>
    <button>Decrease Count</button>

     </>
  )
}

export default App
