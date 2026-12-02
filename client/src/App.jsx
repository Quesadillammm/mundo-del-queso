import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import PublicOnlyRoute from "./routes/PublicOnlyRoute.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import NotFound from "./pages/NotFound.jsx";
import AdminOverview from "./pages/admin/AdminOverview.jsx";
import AdminProducts from "./pages/admin/AdminProducts.jsx";
import AdminOrders from "./pages/admin/AdminOrders.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import UserOverview from "./pages/user/UserOverview.jsx";
import UserCatalog from "./pages/user/UserCatalog.jsx";
import UserBoards from "./pages/user/UserBoards.jsx";
import UserOrders from "./pages/user/UserOrders.jsx";
import UserProfile from "./pages/user/UserProfile.jsx";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin" element={<DashboardLayout role="admin" />}>
            <Route index element={<AdminOverview />} />
            <Route path="catalogo" element={<AdminProducts />} />
            <Route path="pedidos" element={<AdminOrders />} />
            <Route path="usuarios" element={<AdminUsers />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute role="user" />}>
          <Route path="/panel" element={<DashboardLayout role="user" />}>
            <Route index element={<UserOverview />} />
            <Route path="catalogo" element={<UserCatalog />} />
            <Route path="tablas" element={<UserBoards />} />
            <Route path="pedidos" element={<UserOrders />} />
            <Route path="perfil" element={<UserProfile />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
