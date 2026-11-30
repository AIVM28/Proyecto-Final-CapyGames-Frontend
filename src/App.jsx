import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

// Componentes
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import AdminLayout from "./Components/AdminLayout";

// Páginas públicas
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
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
import AdminOrders from "./pages/AdminOrders";

// Layout de la tienda pública
function StoreLayout() {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    );
}

// Evita el acceso al panel sin permisos de administrador
function AdminRoute() {
    const { loadingSession, isAuthenticated, isAdmin } = useAuth();

    if (loadingSession) {
        return <div className="admin-route-loading">Verificando sesión...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return <AdminLayout />;
}

function App() {
    return (
        <Routes>
            {/* TIENDA PÚBLICA */}
            <Route element={<StoreLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/productos" element={<Products />} />
                <Route path="/productos/:id" element={<ProductDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Register />} />
                <Route path="/carrito" element={<Cart />} />
                <Route path="/direcciones" element={<Addresses />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/pedidos" element={<MyOrders />} />
                <Route path="/perfil" element={<Profile />} />
                <Route path="*" element={<NotFound />} />
            </Route>

            {/* PANEL ADMINISTRATIVO PROTEGIDO */}
            <Route path="/admin" element={<AdminRoute />}>
                <Route index element={<AdminDashboard />} />

                {/* PRODUCTOS */}
                <Route path="productos" element={<AdminProducts />} />
                <Route path="productos/nuevo" element={<AdminProductForm />} />
                <Route
                    path="productos/:id/editar"
                    element={<AdminProductForm />}
                />

                {/* CATEGORÍAS */}
                <Route path="categorias" element={<AdminCategories />} />
                <Route
                    path="categorias/nueva"
                    element={<AdminCategoryForm />}
                />
                <Route
                    path="categorias/:id/editar"
                    element={<AdminCategoryForm />}
                />

                {/* PEDIDOS */}
                <Route path="pedidos" element={<AdminOrders />} />
            </Route>
        </Routes>
    );
}

export default App;
