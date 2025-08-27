import { useSelector } from "react-redux";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Navbar from "./components/Nvabar/Navbar";
import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/home/Homepage";
import Profile from "./pages/admin/Profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddProduct from "./pages/admin/AddProduct";
import EditProd from "./pages/admin/EditProd";
import CusProfile from "./pages/customer/CusProfile";
import Checkout from "./pages/customer/Checkout";
import Orders from "./pages/customer/Orders";
import Cart from "./pages/customer/Cart";
import AllOrders from "./pages/admin/AllOrders";
import OrdersChart from "./pages/admin/charts/OrdersChart";
import DisplayProds from "./pages/admin/DisplayProds";

const App = () => {
  const user = useSelector((state) => state.auth.user);
  // console.log(user, "user will print here");
  return (
    <div>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={user?.role === "admin" ? <Profile /> : <Homepage />}
        />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/profile"
          element={
            user?.role === "admin" ? (
              <Profile />
            ) : user?.role === "customer" ? (
              <CusProfile />
            ) : (
              <Login />
            )
          }
        />
        <Route path="/addproduct" element={<AddProduct />} />
        <Route path="/editproduct" element={<EditProd />} />
        {/* customer routes */}
        <Route path="/profile" element={<CusProfile />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/seller/orders" element={<AllOrders />} />
        <Route path="/chart/seller/orders" element={<OrdersChart />} />
        <Route path="/inventory/sellerId" element={<DisplayProds />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
};

export default App;
