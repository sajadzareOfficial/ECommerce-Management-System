import React from "react";
import { HeaderITEMS } from "../../../../constants/constants";
import { BrowserRouter, Link } from "react-router-dom";

function Desktop() {
  return (
    <div className=" hidden w-full  md:flex-center ">
      <div className="w-3/4  flex-center  justify-around">
        {HeaderITEMS.map((item) => {
        return <Link to={item.path} key={item.id} className="text-darkTitle light:text-lightTitle " >{item.Content}</Link>;
      })}
      </div>
    
        <img src="/assets/icons/Header/sun-svgrepo-com (11).svg" className=" w-8 ring ring-lightPrimary rounded-full p-1 hover:rotate-45 hover:transition-transform" alt="" onClick={
          event=>{
            document.documentElement.classList.toggle("light"); 
          }
        } />
    </div>
  );
}

export default Desktop;
