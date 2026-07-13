import { useState , useCallback ,useEffect , useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [length, setLength] = useState(6)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //useref hook 

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback( ()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str += "0123456789"
    if(characterAllowed) str += ",./;'[]\=-()*&^%$#@!~₹`<>?:{}"
    for (let i = 1 ; i <= length; i++) {

     let char = Math.floor(Math.random() * str.length +1)
     pass += str.charAt(char) 
1      
    }
    setPassword(pass)

  } , [length , numberAllowed,characterAllowed ,setPassword])
  
  

 const copyPasswordClipboard = useCallback(()=>{
  //  window.navigator.clipboard.writeText(password) this is basic way , but we cant give user more optimize result like when user copy we cant give any response to user about action perform 

  passwordRef.current?.select();
 
  passwordRef.current?.setSelectionRange(0 , password.length)

  window.navigator.clipboard.writeText(password)
  // try {
  //   passwordRef.current?.select();

  //   alert(`Password copied: ${password}`);
  // } catch (err) {
  //   alert("Failed to copy password");
  // }
  

   }, [password])

   
   // one more way to pop aler 

  /* const [copied, setCopied] = useState(false);

const copyPasswordClipboard = async () => {
  await navigator.clipboard.writeText(password);
    passwordRef.current?.select();
  setCopied(true);


  setTimeout(() => {
    setCopied(false);
  }, 2000);
};

// and render this in div 
  <div>
  {copied && (
  <p className="text-green-500 mt-2">
    Password copied: {password}
  </p>
)}
</div> 

*/

  useEffect(()=> {passwordGenerator()}
  ,[length , numberAllowed ,characterAllowed ,passwordGenerator])
  return (
    
    <>
   <div className='justify-center flex my-50'>
  <div className=' w-full max-w-md max-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800 text-center'>

    <h1 className='my-3'>Password Generator </h1>

   <div className='flex shadow rounded-b-lg overflow-hidden mb-4'>


      <input type='text'
       value={password}
       className=" outline-none w-full py-1 px-3"
       placeholder="Password"
       readOnly
       style={{backgroundColor:"white"}}
       ref={passwordRef}

      />

      <button
      className='outline-none py-1 px-3 text-white bg-gray-700'
      onClick={copyPasswordClipboard}
      >Copy</button>


     </div>

     <div className='flex test-sm gap-x-2'>
       <div className='flex items-center gap-x-1'>
        <input
        type='range'
        min={6}
        max={100}
        value={length}
        className=' cursor-pointer'
        onChange={(e) => {setLength(e.target.value)}}

        />
        <label > Length : {length}</label>
        

       </div>
       <div className='flex items-center gap-x-1'>
        <input 
        type="checkbox" 
        defaultChecked ={numberAllowed}
        id="numberInput"
        onChange={()=>{
          setNumberAllowed((prev) => !prev);
        }}
        />
        <label htmlFor="numberInput">Number</label>
       </div>

       <div className='flex items-center gap-x-1'>
        <input 
        type="checkbox" 
        defaultChecked ={characterAllowed}
        id="characterInput"
        onChange={()=>{
          setCharacterAllowed((prev) => !prev);
        }}
        />
        <label htmlFor="characterInput">Character</label>

       </div>
     </div>
   
  </div>
</div>


    
    </>
  )
}

export default App
