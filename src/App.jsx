import React from 'react'
import Mainroutes from './routes/Mainroutes'
import NavBar from './components/NavBar'

const App = () => {
  return (
    <div className='py-10 px-[10%] w-screen h-screen bg-gray-800 text-white font-thin '>
      <NavBar />
      <Mainroutes />
    </div>
  )
}

export default App