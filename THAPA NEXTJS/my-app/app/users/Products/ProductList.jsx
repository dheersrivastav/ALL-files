"use client"
import React from 'react'
import { useSearchParams } from 'next/navigation'

function ProductList() {
    const params=useSearchParams() ;
    console.log('inside',useSearchParams)

  return (
    <div>ProductList</div>
  )
}

export default ProductList