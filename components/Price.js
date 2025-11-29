"use client";
import  React, { useEffect, useState} from 'react'

const Price = ({price,id,options}) => {
    const[total,settotal]=useState(price);
    const[quantity,setquantity]=useState(1);
    const[select,setselect]=useState(0);
useEffect(()=>{
    settotal(
        quantity*(options ? price + options[select].additionalPrice : price)
    );
},[quantity,select,options,price]);

  return (
    <div className='flex flex-col gap-4'>
      <h2 className='text-2xl font-bold'>${total.toFixed(2)}</h2>
      <div className='flex gap-4'>  
        {options?.map((option,index) => (
            <button key={option.title} className=' p-2 ring-1 ring-red-400 rounded-md'
           style={{backgroundColor: select===index ? "rgb(248 113 113)" : 'white', color: select===index ?'white' : "rgb(248 113 113)"

           }}
              onClick={()=>setselect(index)
                
              }
            
            >
            {option.title}</button>
        ))}
      </div>

      <div className=' flex justify-between items center'>
        <div className=' flex w-full justify-between ring-1 ring-red-500 items-center gap-2 '>
            <span>Quantity</span>
            <div className='flex gap-4 items-center'>
       
        <button onClick={()=>setquantity(prev=>(prev>1 ? prev-1 : 1 )) }>{'<'}</button>
        <span>{quantity}</span>
        <button onClick={()=>setquantity(prev=>(prev<9 ? prev+1 : 9 )) }>{'>'}</button>
        </div>
        </div>
        <button className='uppercase bg-red-500 w-46 text-white p-3'>Add to Cart</button>
      </div>
    </div>
  )
}

export default Price
