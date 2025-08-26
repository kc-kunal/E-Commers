import React, { useState } from "react";
import { category } from "../category";
import { dummydata } from "../dummydata";
import Product from "../componants/Product";
import { FaShopify } from "react-icons/fa";

function Shop() {
      let [cate,setCate] = useState(dummydata);
      function filterProducts (category){
       if(category==="All")
       {
        setCate(dummydata);
       }
       else
       {
         const updateData =  dummydata.filter((item)=>(item.category===category))
        setCate(updateData);
       }
      }
  return (
    <div className="w-full ">
        <h1 className="flex justify-center items-center gap-2 font-bold text-[4.5vh] mt-2">Shop <FaShopify className=" text-[4.5vh]" /></h1>
        {/* category */}
      <div className="w-full flex justify-center items-center flex-wrap mt-4 gap-5 p-1">
        {category.map((item) => (
          <div
            key={item.id}
            className="h-[150px] w-[100px] flex justify-center items-center flex-col p-3 
                rounded-lg shadow-md cursor-pointer  
                hover:shadow-2xl hover:shadow-black/80 hover:scale-105 
                transition duration-300"
            onClick={() => filterProducts(item.name)}
          >
            <div className="w-[100%] h-[75%] overflow-hidden flex justify-center items-center">
              <img src={item.img} className="object-contain h-full w-full" />
            </div>
            <span className="mt-2 text-black font-medium">{item.name}</span>
          </div>
        ))}
      </div>
      {/* product */}
      <div className='w-full flex justify-center items-center gap-8  flex-wrap '>
        {cate.map((item,index)=>(
          <Product key={index} img={item.image} price={item.price} name={item.name} id={item.id}/>
          
        ))}
      </div>
    </div>
  );
}

export default Shop;
