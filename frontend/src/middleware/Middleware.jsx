import React, {  useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'
export const Middleware = ({children}) => {
    const [isLoading,setIsLoading]=useState(true)
    const navigate=useNavigate()
    useEffect(()=>{
       const token=localStorage.getItem("token")
       if(!token){
           navigate("/authenticate")
       }
       setTimeout(()=>{
        setIsLoading(false)
       },2000)
       
    },[])
if(isLoading){
    return <Loader/>
}
  return (
    <>
    {children}
    </>
  )
}
