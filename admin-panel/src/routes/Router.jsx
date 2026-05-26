import {
  Routes,
  Route,
} from "react-router-dom";

import RegisterPage from "../pages/auth/RegisterPage";
import LoginPage from "../pages/auth/LoginPage";
import ProductsPage from "../pages/products/ProductsPage";

function Router() {
  return (
    <Routes>
      <Route
        path="/register"
        element={<RegisterPage />}
      />

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/products"
        element={<ProductsPage />}
      />
    </Routes>
  );
}

export default Router;