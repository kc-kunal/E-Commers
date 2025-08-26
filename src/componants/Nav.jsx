import React from "react";
import { FaShopify } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
function Nav() {
  let dispatch = useDispatch()
  let item = useSelector(state=>state.cart)
  return (
    <div className="w-full  font-poppins  " style={{
  boxShadow: "0 4px 4px -2px rgba(0,0,0,0.5)" // only bottom
}}>
      <div className="flex items-center justify-between h-[50px] bg-[rgb(25,30,34)] px-3">
        <div className="flex gap-2 items-center text-white font-semibold">
          <span>KC-Shops</span> <FaShopify className=" text-[20px]" />
        </div>
        <form className="w-[50%] h-[70%] bg-white flex items-center justify-center rounded-md overflow-hidden">
          <input type="text" placeholder="Serch items.." className="h-full w-[75%] outline-none border-none p-2 text-[14px]"/>
          <button className="h-full w-[25%] flex justify-end items-center pr-2 border-none">
            <FaSearch />
          </button>
        </form>
       <Link to="/cart"> <div className="flex  text-white relative">
          <TiShoppingCart className="text-[35px] " />
          <span className=" text-[12px] absolute  top-[-8px] right-[0px]">{item.length}</span>
        </div></Link>
      </div>
      <div className="flex h-[30px] bg-[rgb(38,45,52)] text-white list-none justify-center items-center gap-6">
       <Link to="/"> <li>Home</li> </Link>
        <Link to="/shop"> <li>Shop</li> </Link>
        <Link to="/cart"> <li>Cart</li> </Link>
        <Link to="/contact"> <li>Contact</li> </Link>
      </div>
    </div>
  );
}

export default Nav;
