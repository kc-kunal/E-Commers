import React from "react";
import CartCard from "../componants/CartCard";
import {  useSelector } from "react-redux";
import allImg from "../assets/emptycart.png";

function Cart() {
  let item = useSelector((state) => state.cart);
   let total = item.reduce((a,b)=>a+b.price,0)
  return (
    <div >
      
      {item.length <= 0 ? (
        <div  className="w-full flex justify-center items-center flex-col">
          <div className="w-[300px] h-[400px] mt-6 flex justify-center items-center flex-col gap-6">
          <img src={allImg} />
          <span className="text-[30px] font-bold">Empty Cart</span>
        </div>
        </div>
      ) : (
       <div className="w-full flex justify-center items-center flex-col">{item.map((item)=>(<CartCard key={item.id} name={item.name} price={item.price} id={item.id} img={item.Image} />))} </div>
      )
      }
      <div className="flex justify-center items-center text-[25px] font-semibold flex-col mt-6">
        <span>Total Item :- {item.length}</span>
        <span>Total Price :- {total}</span>
      </div>
    </div>
  );
}

export default Cart;
