import React from "react";
import { useEffect } from "react";

import { Link, useParams,Navigate } from "react-router-dom";
import { ProductsItems } from "../constants/constants";
const ProductInfo = ({ props }) => {
  const queryString = useParams();
    // console.log("querryyy iss",queryString)
  
  let hasProductData = ProductsItems.some((item) => queryString.id === item.id);
//   let hasProductData = true

  console.log("has product ", hasProductData);
    
  return (
     hasProductData?<div className="text-6xl text-red-500" >this page is for product </div>:<Navigate to='/products' />
  )
};

export default ProductInfo;
