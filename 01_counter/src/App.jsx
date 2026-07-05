import {useState} from 'react'
import './App.css'

function App() {

  let [counter , setCounter] = useState(0) 
  


  /* useState(need to give default value) , & useState gives - an array [] in which the first one will be the counter at 0th index and 1st index - it will give Function 
  
  in simple term - from above ex - setCounter is a method which will control counter 
  
  */


  const addValue = () => {
    
    /* counter = counter + 1 ; 
    setCounter(counter) OR  */ 
    if  (counter < 5 ){
      
      setCounter(counter + 1 )
      
     }
    
    
    console.log('Function working', counter);
  }

  
  const removeValue = ()=> {
    
    if(counter <=-5){
      return 0 
    }
    setCounter(counter - 1 ) 
    
    console.log('remove fn working' , counter);

  }

  return (
    <>
    
     <h1> im here guys </h1>
    
     <h2> Counter : {counter} </h2>

     {counter >= 5 && <h2>Limit Reached</h2>}
     {counter <= -5 && <h2>Lower limit Reached </h2>}

    <button onClick={ addValue }>
      
      Increase Count
      
      </button>
    <br></br>

    <button onClick={removeValue }>
      
      Decrease Count
      
    </button>

     </>
  )
}

export default App
