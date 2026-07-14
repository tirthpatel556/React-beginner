import React from 'react'
import Home from './Pages/Home'
import ButtonComponent from './Components/ButtonComponent'
import About from './Pages/About'
import Contact from './Pages/Contact'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NoPage from './Pages/NoPage'
import Layout from './Layout/Layout'
import Shop from './Pages/Shop'
import Login from './Pages/Login'
import Register from './Pages/Register'


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path='/shop' element={<Shop />} />
            <Route path="*" element={<NoPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App