import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from './Components/Home/Home';
import About from './Components/About/About';
import Shop from './Components/Shop/Shop';
import Result from './Components/Result/Result';
import Products from './Components/Products/Products';
import Contact from './Components/Contact/Contact';

const App = () => {
  return (
    <>
      {/* <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/' element={<About />}></Route>
      </Routes> */}
      <Home />
      <About />
      <Shop />
      <Result />
      <Products />
      <Contact />
    </>
  )
}

export default App