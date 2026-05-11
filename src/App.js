import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './CSS/App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar'
import Home from './page/Home';

const App = () => {
  return (
    
      <div >
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>} />
        </Routes>
      </div>
    
  )
}

export default App