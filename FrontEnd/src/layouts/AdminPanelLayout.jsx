import React from 'react';
import { Outlet } from "react-router-dom";
const AdminPanelLayout = () => {
     return (
    <>
      <div className='w-screen h-screen flex-center'>
            <Outlet />
      </div>
    </>
  );}

export default AdminPanelLayout;
