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
import ManageProducts from './Admin/ManageProducts'
import ManageCategory from './Admin/ManageCategory'
import AdminLayout from './Layout/AdminLayout'
import AdminDashboard from './Admin/AdminDashboard'
import Profile from './Pages/Profile'
import AddToCart from './Pages/AddToCart'


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path='/shop' element={<Shop />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/add-to-cart" element={<AddToCart />} />
            <Route path='/manage-products' element={<ManageProducts />} />
            <Route path='/manage-categorys' element={<ManageCategory />} />
            <Route path="*" element={<NoPage />} />
          </Route>

          <Route path='/admin' element={<AdminLayout />} >
          <Route index element={<AdminDashboard />} />
          
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App