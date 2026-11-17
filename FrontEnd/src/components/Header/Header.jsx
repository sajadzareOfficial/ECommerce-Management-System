import React from "react";

import Desktop from "./Component/Desktop/Desktop";
import Mobile from "./Component/Mobile/Mobile";

function Header() {
  return (
    <div className="w-80  md:w-4/5  h-11 flex justify-between items-center top-3 rounded-md fixed bg-DarkHeaderColor  light:bg-LightHeaderColor ">
      <img className="w-10 mb-1 " src="/assets/icons/Header/logo.svg" alt="salam" />
      <Desktop />
      <Mobile />
    </div>
  );
}

export default Header;
