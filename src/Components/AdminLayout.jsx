
import { Link, NavLink, Outlet } from "react-router-dom";
import "../Styles/AdminLayout.css";

function AdminLayout() {
    return (
        <div className="admin-layout">

            {/* BARRA LATERAL */}
            <aside className="admin-sidebar">

                <Link to="/" className="admin-logo">
                    CAPY<span>GAMES</span>
                    <small>ADMIN</small>
                </Link>

                <div className="admin-sidebar-title">
                    ADMINISTRACIÓN
                </div>

                <nav className="admin-navigation">

                    <NavLink
                        to="/admin"
                        end
                        className={({ isActive }) =>
                            isActive ? "admin-nav-link active" : "admin-nav-link"
                        }
                    >
                        <span>▦</span>
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/admin/productos"
                        className={({ isActive }) =>
                            isActive ? "admin-nav-link active" : "admin-nav-link"
                        }
                    >
                        <span>▣</span>
                        Productos
                    </NavLink>

                    <NavLink
                        to="/admin/categorias"
                        className={({ isActive }) =>
                            isActive ? "admin-nav-link active" : "admin-nav-link"
                        }
                    >
                        <span>◇</span>
                        Categorías
                    </NavLink>

                    <NavLink
                        to="/admin/pedidos"
                        className={({ isActive }) =>
                            isActive ? "admin-nav-link active" : "admin-nav-link"
                        }
                    >
                        <span>≡</span>
                        Pedidos
                    </NavLink>

                </nav>

                <div className="admin-sidebar-bottom">

                    <Link to="/">
                        ← Volver a la tienda
                    </Link>

                </div>

            </aside>

            {/* ÁREA PRINCIPAL */}
            <div className="admin-workspace">

                <header className="admin-topbar">

                    <div className="admin-topbar-title">
                        PANEL ADMINISTRATIVO
                    </div>

                    <div className="admin-user">

                        <div className="admin-avatar">
                            A
                        </div>

                        <div>
                            <strong>Administrador</strong>
                            <span>Panel de control</span>
                        </div>

                    </div>

                </header>

                {/* AQUÍ SE MOSTRARÁ CADA PÁGINA */}
                <div className="admin-content">
                    <Outlet />
                </div>

            </div>

        </div>
    );
}

export default AdminLayout;
