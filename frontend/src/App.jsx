import { useEffect, useState } from 'react'
import { Authentication } from './pages/Authentication'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import { Middleware } from './middleware/Middleware'
import Home from './pages/Home'

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
    <Route path="/authneticate" element={<Authentication/>}/>
    <Route path="/" element={<Middleware><Home/></Middleware>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
