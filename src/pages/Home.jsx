import React, { useState } from 'react'
import Nav from '../componants/Nav'
import { category } from '../category'
import bg0 from "../assets/bg0.gif"; 
import Product from '../componants/Product';
import { dummydata } from '../dummydata';



function Home() {
  let [cate,setCate] = useState(dummydata);
  function filterProducts (category){
    const updateData =  dummydata.filter((item)=>(item.category===category))
    setCate(updateData);
  }
  return (
    <>
      <div className='w-full mt-5 flex justify-center items-center'>
        <img src={bg0} className='w-[90%] rounded-md shadow-lg' />
      </div>

      <div className='w-full flex justify-center items-center flex-wrap mt-4 gap-5 p-1'>
        {category.slice(0, 5).map((item) => (
          <div 
            key={item.id}
            className='h-[250px] w-[200px] flex justify-center items-center flex-col p-3 
             rounded-lg shadow-md cursor-pointer  
             hover:shadow-2xl hover:shadow-black/80 hover:scale-105 
             transition duration-300' onClick={()=>filterProducts(item.name)}
          >
            <div className='w-[100%] h-[75%] overflow-hidden flex justify-center items-center'>
              <img src={item.img} className='object-contain h-full w-full' />
            </div>
            <span className='mt-2 text-black font-medium'>{item.name}</span>
          </div>
        ))}
      </div>
      <h1 className='flex justify-center items-center font-bold text-[40px] p-3'>Trending Product</h1>
       {/* product  */}
      <div className='w-full flex justify-center items-center gap-8  flex-wrap '>
        {cate.slice(0,7).map((item,index)=>(
          <Product key={index} img={item.image} price={item.price} name={item.name} id={item.id}/>
        ))}
      </div>
    </>
  )
}

export default Home
