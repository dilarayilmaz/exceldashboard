import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./store/authContext";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import CustomersPage from "./pages/CustomersPage";
import StockPage from "./pages/StockPage";
import InvoicesPage from "./pages/InvoicesPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import MainLayout from "./components/MainLayout";
import CustomerTransactionsPage from "./pages/CustomerTransactionsPage";
import StockTransactionsPage from "./pages/StockTransactionsPage";
import CategoriesPage from "./pages/CategoriesPage";
import CashPage from "./pages/CashPage";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <MainLayout />
              </PrivateRoute>
            }
          >
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="stok" element={<StockPage />} />
            <Route path="invoices" element={<InvoicesPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="fatura" element={<InvoicesPage />} />
            <Route path="cari/:id/hareketler" element={<CustomerTransactionsPage />} />
            <Route path="cari" element={<CustomersPage />} />
            <Route path="stok/:id/hareketler" element={<StockTransactionsPage />} />
            <Route path="kategori" element={<CategoriesPage />} />
            <Route path="kasa" element={<CashPage />} />
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
