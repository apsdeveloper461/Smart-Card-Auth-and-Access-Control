import React from 'react'

const Loader = () => {
  return (
  <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="loader">
    <span className="loader-text">loading</span>
      <span className="load"></span>
  </div>
  </div>
  )
}

export default Loader