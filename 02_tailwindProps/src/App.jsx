
import './App.css'
import Card from './assets/components/Card.jsx' 


function App() {
 

  return (
    <>
    <div className="h-screen bg-black flex justify-center items-center">
     <h1 className="text-5xl font-bold text-white">
        Tailwind is Working 🚀
      </h1>
    <Card userName = "Hey Its me Here " btnText="click me "/>
     <Card userName= "Sumit here " btnText="visit me "/>
     </div>
    </>
  )
}

export default App
