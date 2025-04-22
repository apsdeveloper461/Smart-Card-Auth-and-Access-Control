import { useEffect, useState } from 'react'
import { Authentication } from './pages/Authentication'

function App() {
useEffect(()=>{
  fetch("http://localhost:5000/api/hello").then((res)=>res.json()).then((data)=>{
    console.log(data)
  }).catch((err)=>{
    console.log(err)
  })
},[])
  return (
    <>
    <Authentication/>
    </>
  )
}

export default App
