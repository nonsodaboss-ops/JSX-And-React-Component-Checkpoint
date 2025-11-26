import React from 'react'
import product from '../product'


const Price = () => {
  return (
    <p className='font-semibold'>${product.price}</p>
  )
}

export default Price