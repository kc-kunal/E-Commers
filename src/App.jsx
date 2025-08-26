import React from 'react'
import Home from './pages/Home';
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Footer from './componants/Footer';
import Nav from './componants/Nav';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Contact from './pages/Contact';

function App() {
  return (
    <>
     <BrowserRouter>
     <Nav/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/shop' element={<Shop/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/contact' element={<Contact/>}/>
     </Routes>
     <Footer/>
     </BrowserRouter>
    </>
  )
}

export default App;