import Image from 'next/image'
import React from 'react'

const Cart = () => {
  return (
    <div className='h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] flex flex-col text-red-500 lg:flex-row'>
      <div className='h-1/2 p-4 flex flex-col justify-center overflow-scroll lg:h-full lg:w-2/3 '>
        <div className='flex items-center justify-between mb-4 pt-6 '>
      <Image src="/temporary/p1.png" alt="" width={100} height={100}/>
      <div className=' '>
        <h1 className=' uppercase font-bold text-xl '>Sicilian</h1>
        <span>Large</span>
      </div>
      <h2 className='font-bold'>$79.60</h2>
      <span className='cursor-pointer'>x</span>
        </div>

         <div className='flex items-center justify-between mb-4 '>
      <Image src="/temporary/p1.png" alt="" width={100} height={100}/>
      <div className=' '>
        <h1 className=' uppercase font-bold text-xl '>Sicilian</h1>
        <span>Large</span>
      </div>
      <h2 className='font-bold'>$79.60</h2>
      <span className='cursor-pointer'>x</span>
        </div>

         <div className='flex items-center justify-between mb-4 '>
      <Image src="/temporary/p1.png" alt="" width={100} height={100}/>
      <div className=' '>
        <h1 className=' uppercase font-bold text-xl '>Sicilian</h1>
        <span>Large</span>
      </div>
      <h2 className='font-bold'>$79.60</h2>
      <span className='cursor-pointer'>x</span>
        </div>
      </div>

      <div className='h-1/2 p-4 bg-fuchsia-50 flex flex-col justify-center gap-4  lg:h-full lg:w-1/3'>
      
      <div className=' flex  justify-between'>
        <span className=''>Subtotal (3 items)</span>
        <span className=''>$81.70</span>
      </div>
      <div className=' flex  justify-between'>
        <span className=''>Service Cost</span>
        <span className=''>$0.00</span>
      </div>
      <div className=' flex  justify-between'>
        <span className=''>Delivery</span>
        <span className='text-green  -500 '>FREE</span>
      </div>
      <hr className=""/>
      <div className=' flex  justify-between'>
        <span className=''>TOTAL ( INCL.VAT)</span>
        <span className='font-bold '>81.70$</span>
      </div>
      <button className='bg-red-500 text-white p-3 rounded-md w-1/2 self-end'>CHECKOUT</button>
      </div>
    </div>
  )
}

export default Cart
