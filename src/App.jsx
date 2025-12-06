import Home from "./Pages/Home"
import Navbar from "./Pages/Navbar"

import { Route, Router,Routes } from "react-router-dom"
import Register from "./Pages/Register"
import Login from "./Pages/Login"
import About from "./Pages/About"
import Menu from "./Pages/Menu"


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
          <Route path="/menu" element={<Menu />} />
        </Routes>

    </>
  )
}

export default App
