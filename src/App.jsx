import { Routes, Route } from "react-router";
import Login from "./pages/Login";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Addresses from "./pages/Addresses";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import Profile from "./pages/Profile";
import ProductDetail from "./pages/ProductDetail";



function App() {
    return (
        <>
            <Header />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/productos" element={<Products />} />

                <Route
                    path="/productos/:id"
                    element={<ProductDetail />}
                />

                <Route path="*" element={<NotFound />} />

                <Route path="/login" element={<Login />} />

                <Route path="/registro" element={<Register />} />
                
                <Route path="/carrito" element={<Cart />} />

                <Route path="/direcciones" element={<Addresses />} />

                <Route path="/checkout" element={<Checkout />} />
                
                <Route path="/pedidos" element={<MyOrders />} />

                <Route path="/perfil" element={<Profile />} />

            </Routes>

            <Footer />
        </>
    );
}

export default App;
