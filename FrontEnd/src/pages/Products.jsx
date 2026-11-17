
import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard/productCard";
function Products() {

  const [ProductsItems, setProductItems] = useState([]);
  const [isDataFetched, setIsDataFetched] = useState(false);

  const ProductsHandler = async () => {
    
      const response = await fetch("http://localhost:5074/Products", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setIsDataFetched(true);
        
      }

      const data = await response.json();

      setProductItems(data);
      

      console.log("Products:", data);

    }
  
  useEffect(() => {
    ProductsHandler();
    console.log(ProductsItems)
  }, []);

  return (
    <div className="size-4/5 bg-gray-300 ring-2 ring-red-700 rounded-2xl grid grid-cols-3 grid-rows-3 items-center ">
      {isDataFetched && ProductsItems.map((item,index) => {
        return <ProductCard items={item} />;
      })}
      {!isDataFetched && <h1 className="text-white text-3xl">Connection is Lost </h1>}
    </div>
  );
}

export default Products;
