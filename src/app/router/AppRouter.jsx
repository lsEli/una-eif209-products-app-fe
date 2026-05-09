import { Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "../../shared/layout/MainLayout.jsx";
import { ProtectedRoute } from "./ProtectedRoute.jsx";
import { AdminRoute } from "./AdminRoute.jsx";
import { HomePage } from "../../features/home/pages/HomePage.jsx";
import { LoginPage } from "../../features/auth/pages/LoginPage.jsx";
import { AccessDeniedPage } from "../../features/auth/pages/AccessDeniedPage.jsx";
import { SessionExpiredPage } from "../../features/auth/pages/SessionExpiredPage.jsx";
import { ProductListPage } from "../../features/products/pages/ProductListPage.jsx";
import { ProductDetailPage } from "../../features/products/pages/ProductDetailPage.jsx";
import { ProductFormPage } from "../../features/products/pages/ProductFormPage.jsx";
import { ProductErrorPage } from "../../features/products/pages/ProductErrorPage.jsx";
import { CategoryListPage } from "../../features/categories/pages/CategoryListPage.jsx";
import { CategoryFormPage } from "../../features/categories/pages/CategoryFormPage.jsx";
import { TagListPage } from "../../features/tags/pages/TagListPage.jsx";
import { TagFormPage } from "../../features/tags/pages/TagFormPage.jsx";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/access-denied" element={<AccessDeniedPage />} />
      <Route path="/session-expired" element={<SessionExpiredPage />} />

      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/error" element={<ProductErrorPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
        </Route>

        <Route element={<AdminRoute />}>
          <Route path="/products/new" element={<ProductFormPage mode="create" />} />
          <Route path="/products/:id/edit" element={<ProductFormPage mode="edit" />} />
          <Route path="/categories" element={<CategoryListPage />} />
          <Route path="/categories/new" element={<CategoryFormPage />} />
          <Route path="/tags" element={<TagListPage />} />
          <Route path="/tags/new" element={<TagFormPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
