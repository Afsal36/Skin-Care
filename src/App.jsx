import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav/Nav'
import ProductDetails from './components/Pages/ProductDetails'
import Wishlist from './components/Pages/Wishlist'
import Cart from './components/Pages/Cart'
import Index from './components/Pages/Index'

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Checkout from './components/Pages/Checkout'
import Footer from './components/Footer/Footer'
import About from './components/Pages/About'
import Shop from './components/Pages/Shop'
import Store from './components/Pages/Store'
import Blog from './components/Pages/Blog'
import Contact from './components/Pages/Contact'
import ScrollToTop from './components/Pages/ScrollTop'

function App() {
  return (
    <>
      <Nav/>
         <ScrollToTop/>
      <Routes>
        <Route path='/' element={<Index/>}/>
        <Route path='/product/:id' element={<ProductDetails/>}/>
        <Route path='/wishlist' element={<Wishlist/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/checkout' element={<Checkout/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/shop' element={<Shop/>}/>
        <Route path='/store' element={<Store/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/contact' element={<Contact/>}/>

      </Routes>
      <Footer/>

      {/* ToastContainer should be only here */}
      <ToastContainer 
        position="top-right"
        autoClose={700}
        pauseOnHover
        closeOnClick
      />
    </>
  )
}

export default App
