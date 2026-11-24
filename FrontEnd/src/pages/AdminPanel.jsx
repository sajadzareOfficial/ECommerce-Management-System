import React, { useEffect, useState } from "react";
import AdminMenueComponent from "../components/Admin/AdminMenueComponent";
const AdminPanel = () => {
  const [PageItems, setPageItems] = useState("");
  const [isItemsLoaded, setIsitemsLoaded] = useState(false);
  const [AdminComponentItems, setAdminComponentItems] = useState([]);
  const FetchData = async () => {
    const response = await fetch("http://localhost:5074/admin/Data", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json().catch("null");
    if (response.ok) {
      setAdminComponentItems(data);
      setIsitemsLoaded(true);
    }
    console.log("the data is \t", data);
  };
  useEffect((e) => {
    // FetchData();
  }, []);

  // return (
  //   <>
  //   {isItemsLoaded ? (
  //       <>
  //         {AdminComponentItems.map((item) => {
  //           return (
  //             <>
  //               <AdminMenueComponent
  //                 Title={`${item.productCategoryName}`}
  //                 link="/"
  //               />
  //             </>
  //           );
  //         })}
  //         {/* <p className="w-12 bg-red-400">Add New Category</p> */}
  //       </>
  //     ) : (
  //       <div className="text-4xl text-red-800">
  //         the data is not fetch yet !!!
  //       </div>
  //     )}
  //     <main className="w-4/5 h-4/5  bg-pink-500">
  //       <h1>Enother</h1>
  //     </main>
  //   </>
  // );
  return (
    <div className="w-full h-full flex-center *:rounded-xl">
      <ul className="Menu grid grid-cols-1 gap-3 w-2/12 text-center h-4/5 bg-blue-600 **:text-red-300">
        <li className="">catgory</li>
        <li className="">items</li>
        <li className="">test</li>
      </ul>
      <div className="staticSection bg-red-600 grid grid-cols-1 w-2/3 h-4/5">
        this is a section test
      </div>
    </div>
  )

};

export default AdminPanel;
