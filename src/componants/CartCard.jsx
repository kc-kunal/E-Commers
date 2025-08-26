import React from "react";
import image1 from "../assets/image1.jpg";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import {RemoveItem} from "../redux/cartSlice"
function CartCard({name,price,img,id}) {
      let dispatch = useDispatch();
  return (
    <div className="w-[70%] h-[140px] flex justify-between items-center flex-col sm:flex-row px-10 mt-5 rounded-lg shadow-2xl shadow-black/50 hover:shadow-black/70 hover:shadow-xl hover:scale-105 transition  duration-300 gap-3 ">
      <div className="flex justify-center items-center gap-3 ">
        <div className="w-[70px] h-[110px] flex justify-center items-center">
          <img src={img} />
        </div>
        <div>
          <span>{name}</span>
          <br />
          <span>₹ {price}/-</span>
        </div>
      </div>
      <div>
        <button onClick={()=>{dispatch(RemoveItem(id)); alert(`${name} is remove from cart ❌`)}} className="flex justify-center items-center gap-3 rounded-lg bg-red-500 outline-none border-none px-3 py-1 text-white">
          Remove <RiDeleteBin6Line />
        </button>
      </div>
    </div> 
  );
}

export default CartCard;
