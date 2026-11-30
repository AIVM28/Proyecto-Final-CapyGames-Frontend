
import { Routes, Route, Outlet } from "react-router";

// Componentes
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import AdminLayout from "./Components/AdminLayout";
import ProtectedRoute from "./Components/ProtectedRoute";
import "./Styles/StoreLayout.css";

// Páginas públicas
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";<<<<<<
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Addresses from "./pages/Addresses";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Páginas administrativas
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminProductForm from "./pages/AdminProductForm";
import AdminCategories from "./pages/AdminCategories";
import AdminCategoryForm from "./pages/AdminCategoryForm";

// Layout de la tienda pública
function StoreLayout() {
    return (
        <div className="store-layout">

            <Header />

            <div className="store-content">
                <Outlet />
            </div>

            <Footer />

        </div>
    );
}

function App() {
    return (
        <Routes>

            {/* TIENDA PÚBLICA */}
            <Route element={<StoreLayout />}>

                <Route path="/" element={<Home />} />

                <Route
                    path="/productos"
                    element={<Products />}
                />

                <Route
                    path="/productos/:id"
                    element={<ProductDetail />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/registro"
                    element={<Register />}
                />

                <Route
                    path="/carrito"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/direcciones"
                    element={
                        <ProtectedRoute>
                            <Addresses />
                        </ProtectedRoute>
                    }   
                />

                <Route
                    path="/checkout"
                    element={
                        <ProtectedRoute>
                            <Checkout />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/pedidos"
                    element={
                        <ProtectedRoute>
                            <MyOrders />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/perfil"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Route>

            {/* PANEL ADMINISTRATIVO */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute role="Administrador">
                        <AdminLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    index
                    element={<AdminDashboard />}
                />

                {/* PRODUCTOS */}
                <Route
                    path="productos"
                    element={<AdminProducts />}
                />

                <Route
                    path="productos/nuevo"
                    element={<AdminProductForm />}
                />

                <Route
                    path="productos/:id/editar"
                    element={<AdminProductForm />}
                />

                {/* CATEGORÍAS */}
                <Route
                    path="categorias"
                    element={<AdminCategories />}
                />

                {/* PEDIDOS: PENDIENTE */}
                <Route
                    path="pedidos"
                    element={
                        <div className="admin-placeholder">
                            <span>ADMINISTRACIÓN</span>
                            <h1>Gestión de pedidos</h1>
                            <p>Este módulo se desarrollará próximamente.</p>
                        </div>
                    }
                />

                <Route
                    path="categorias/nueva"
                    element={<AdminCategoryForm />}
                />

                <Route
                    path="categorias/:id/editar"
                    element={<AdminCategoryForm />}
                />

            </Route>

        </Routes>
    );
}

export default App;

