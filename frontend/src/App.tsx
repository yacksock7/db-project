import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/components/Layout'
import HomePage from '@/pages/HomePage'
import AboutPage from '@/pages/AboutPage'
import PortfolioPage from '@/pages/PortfolioPage'
import ContactPage from '@/pages/ContactPage'

import { AdminAuthProvider } from '@/contexts/AdminAuthContext'
import AdminAuthGuard from '@/components/admin/AdminAuthGuard'
import AdminLayout from '@/components/admin/AdminLayout'
import AdminLoginPage from '@/pages/admin/AdminLoginPage'
import DashboardPage from '@/pages/admin/DashboardPage'
import CategoriesPage from '@/pages/admin/CategoriesPage'
import CategoryDetailPage from '@/pages/admin/CategoryDetailPage'
import ApplicantsPage from '@/pages/admin/ApplicantsPage'
import ApplicantDetailPage from '@/pages/admin/ApplicantDetailPage'

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<Layout><Routes><Route path="*" element={null} /></Routes></Layout>} />
      <Route path="/" element={<Layout><HomePage /></Layout>} />
      <Route path="/about" element={<Layout><AboutPage /></Layout>} />
      <Route path="/portfolio" element={<Layout><PortfolioPage /></Layout>} />
      <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
      <Route path="/apply" element={<Navigate to="/contact" replace />} />

      {/* Admin routes */}
      <Route
        path="/admin/login"
        element={
          <AdminAuthProvider>
            <AdminLoginPage />
          </AdminAuthProvider>
        }
      />
      <Route
        path="/admin/*"
        element={
          <AdminAuthProvider>
            <AdminAuthGuard>
              <Routes>
                <Route element={<AdminLayout />}>
                  <Route index element={<DashboardPage />} />
                  <Route path="categories" element={<CategoriesPage />} />
                  <Route path="categories/new" element={<CategoryDetailPage />} />
                  <Route path="categories/:id" element={<CategoryDetailPage />} />
                  <Route path="applicants" element={<ApplicantsPage />} />
                  <Route path="applicants/:id" element={<ApplicantDetailPage />} />
                </Route>
              </Routes>
            </AdminAuthGuard>
          </AdminAuthProvider>
        }
      />
    </Routes>
  )
}

export default App
