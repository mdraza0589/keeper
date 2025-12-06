import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from './pages/user-view/Homepage';
import CartPage from './pages/user-view/CartPage';


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/cart' element={< CartPage/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

