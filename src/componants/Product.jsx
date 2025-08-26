import React from 'react'
import image1 from "../assets/image1.jpg";
import {useDispatch} from "react-redux"
import { AddItem } from '../redux/cartSlice';

function Product({img,name,price,id}) {
  let dispatch = useDispatch()
  return (
    <div className=' w-[185px] shadow-2xl rounded-lg p-3 flex justify-center items-center flex-col gap-3 hover:shadow-2xl hover:shadow-black/80 hover:scale-105 transition duration-300 cursor-pointer'>
      
      {/* Image section */}
      <div className='h-[170px] w-full'>
        <img src={img} className='w-full h-full object-contain'/>
      </div>

      {/* Details */}
      <div className='flex justify-start items-start flex-col  text-[15px] gap-1'>
        <span>{name}</span>
        <span>₹{price}/-</span>
        {/* Button */}
      <button  onClick={()=>{dispatch(AddItem({id:id,name:name,price:price, Image:img})); alert(`${name} is added to cart ✅`)}}  className='px-5 py-1 bg-black text-white p-2 text-[15px] rounded-md hover:bg-gray-700 '>Add +</button>
      </div>

      
    </div>
  )
}

export default Product
