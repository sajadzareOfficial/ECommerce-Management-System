import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import LoginPage from "../pages/LoginPage";
import SignInPage from "../pages/SignInPage";
import Products from "../pages/Products";
import MainLayout from "../layouts/MainLayout";
import AdminPanelLayout from "../layouts/AdminPanelLayout";
import Page404 from "../pages/page404";
import ProductInfo from "../pages/ProductInfo";
import AdminPanel from "../pages/AdminPanel";
function Routers() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />{" "}
          <Route path="/signIn" element={<SignInPage />} />
          
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductInfo />} />
        </Route>
        <Route element={<AdminPanelLayout/>}>
              <Route path="/admin" element={<AdminPanel />}/>
        </Route>

        <Route path="*" element={<Page404 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Routers;
