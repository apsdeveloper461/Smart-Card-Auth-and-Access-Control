import React from 'react'

import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom';

export const Authentication = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
    const navigate=useNavigate();
  const onSubmit = async(data) => {
    console.log(data)
    // Handle authentication logic here
    const reponse=await fetch("http://localhost:5000/api/authenticate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    const result=await reponse.json()
    console.log(result)
    if(result.status=="OK"){
      console.log(result)
        localStorage.setItem("token",result.challenge)
        setTimeout(() => {
          navigate("/")
        }, 1000)

    }else{
      alert("Authentication failed")
    }
  }

  return (
    <>
    <section className="bg-gray-100 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md">
        <div className="p-8">
          <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
            Smart Card Authentication
          </h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                Your username
              </label>
              <input
                type="text"
                id="username"
                {...register('username', { required: 'Username is required' })}
                className="mt-1 block w-full px-4 py-2 outline-none text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="username"
              />
              {errors.username && (
                <p className="text-sm text-red-600 mt-1">{errors.username.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                id="password"
                {...register('password', { required: 'Password is required' })}
                className="mt-1 block w-full px-4 py-2 outline-none text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 text-white outline-none cursor-pointer bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300"
            >
              Authenticate
            </button>
          </form>
        </div>
      </div>
    </section>
    </>
  )
}
