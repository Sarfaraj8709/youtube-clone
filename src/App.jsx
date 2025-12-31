import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home/Home'
import Video from './components/Video/Video'
import Sidebar from './components/Sidebar/Sidebar'
import Search from './components/Search/Search'

function App() {
  const [sidebar, setSidebar] = useState(true);

  return (
    <>
      <Navbar setSidebar={setSidebar}/>
       
       <Sidebar sidebar={sidebar}/>

         {sidebar && (
          <div className="fixed inset-0 bg-black/50 z-30"/>
         )}
         
          <Routes>
            <Route path="/" element={<Home sidebar={sidebar}/>} />
            <Route path="/video/:categoryId/:videoId" element={<Video sidebar={sidebar}/>} />
            <Route path="/search/:query" element={<Search/>}/>
          </Routes>
        
    </>
  )
}

export default App
