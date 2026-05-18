import { AdminLayout } from '../components/layout/AdminLayout'
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage'
import { AdminRoomTypesPage } from '../pages/admin/AdminRoomTypesPage'
import { AdminServicesPage } from '../pages/admin/AdminServicesPage'
import type { AppRoute } from '../types'

export const privateRoutes: AppRoute[] = [
  {
    key: 'admin',
    element: (navigate) => (
      <AdminLayout currentRoute="admin" navigate={navigate}>
        <AdminDashboardPage />
      </AdminLayout>
    ),
  },
  {
    key: 'adminRooms',
    element: (navigate) => (
      <AdminLayout currentRoute="adminRooms" navigate={navigate}>
        <AdminRoomTypesPage />
      </AdminLayout>
    ),
  },
  {
    key: 'adminServices',
    element: (navigate) => (
      <AdminLayout currentRoute="adminServices" navigate={navigate}>
        <AdminServicesPage />
      </AdminLayout>
    ),
  },
]
