import React from "react";
import { useEffect } from "react";
import { Link, Navigate, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function ProductCard(props) {
//   const navigate = useNavigate();

  return (
    <div  
      className="w-4/5 h-full rounded-md flex-col-center bg-DarkHeaderColor/50 ring ring-white/50 "
      
    >
      <img
        className=" w-full h-1/2 "
        src={`${props.items.imgSrc}`}
        alt="productCard_imgs"
      />
      <hr />
      <h2>{props.items.title}</h2>
      <div className="w-full flex items-center justify-around">
        <div className="price flex-center">{props.items.Price}<img src="/assets/icons/PriceIcon.svg"/></div>
        <Link to={`${props.items.id}`} className="BuyBtn">
          buyNow
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
