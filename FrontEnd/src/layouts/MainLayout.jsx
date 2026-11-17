import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import React from "react";
import Footer from "../components/Footer/Footer";

function MainLayout() {
  return (
    <>
      <Header />
          <main className="size-full flex-col-center  bg-Dark-Gradiant  light:bg-Light-Gradiant">
            <Outlet />
          </main>
      <Footer />
    </>
  );
}
export default MainLayout;
