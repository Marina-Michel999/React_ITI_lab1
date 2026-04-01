import React from 'react'

export default function Button({ productName }) {
    function logName() {
        console.log(productName);
    }
  return (
    <div>
      <button 
      className='bg-red-500 hover:bg-red-700 text-white  py-1 px-2 rounded'
      onClick={logName}>
        Click
      </button>
    </div>
  )
}
