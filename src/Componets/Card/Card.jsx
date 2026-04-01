import React from 'react'
import Button from '../Button/Button'

export default function Card({ product }) {
    const { name, description, image } = product;
  return (
    <>
        <div className='bg-white shadow-md rounded-lg p-6'>
        <img src={image} alt={name} className='w-full h-48 object-contain ' />
          <h2 className='text-xl font-bold mb-2'>{name}</h2>
          <p className='text-gray-600 pb-2'>{description}</p>
          <Button productName={name} />
        </div>
    </>
  )
}
