
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

// Website Layout
import MainLayout from "./components/website/layout/MainLayout";

// Website Pages
import Home from "./pages/website/Home";
import Menu from "./pages/website/Menu";
import About from "./pages/website/About";
import Contact from "./pages/website/Contact";

// Admin Pages
import Login from "./pages/admin/Login";
import AdminLayout from "./components/admin/layout/AdminLayout";
import Products from "./pages/admin/Products";
import Discounts from "./pages/admin/Discounts";
import Categories from "./pages/admin/Categories";
import Restaurant from "./pages/admin/Restaurant";
import ProtectedRoute from "./pages/admin/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

// Website Layout
function WebsiteLayout() {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
}


function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>

        {/* Website Routes */}
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>


        {/* Admin Routes */}
        <Route path="/admin/login" element={<Login />} />

        
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="products" element={<Products />} />
            <Route path="discounts" element={<Discounts />} />
            <Route path="categories" element={<Categories />} />
            <Route path="restaurant" element={<Restaurant />} />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
