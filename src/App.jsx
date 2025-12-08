import Home from "./Pages/Home"
import Navbar from "./Pages/Navbar"

import { Route, Router,Routes } from "react-router-dom"
import Register from "./Pages/Register"
import Login from "./Pages/Login"
import About from "./Pages/About"
import Footer from "./Pages/Footer"



function App() {
  

  return (
    <>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about" element={<About />} />
        </Routes>
<Footer/>
    </>
  )
}

export default App
