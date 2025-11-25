import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDetails from "./pages/ProductDetail";
import Register from './pages/Register';
import Login from './pages/Login';
import PaymentPage from "./pages/PaymentPage";
import Profile from './pages/Profile';
import ProductPage from './pages/ProductPage';
import MyOrders from "./pages/MyOrders";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
       <Route path='/home' element={<Home/>}/> 
      <Route path="/cart" element={<Cart />} />
       <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/my-orders" element={<MyOrders />} />


    </Routes>
  );
}

export default App;
