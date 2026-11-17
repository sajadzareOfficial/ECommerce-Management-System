import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
// Navigate
const AdminMenueComponent = (props) => {
    
    return (
        <div className=' w-1/3 h-4/5 md:w-1/2 grid grid-rows-3 grid-cols-1 bg-red-400  '>
            <div className="w-full text-center bg-gray-400" onClick={e=><Navigate to={props.link}/>}>
                {props.Title}
            </div> 
        </div>
    );
}

export default AdminMenueComponent;
