import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { roleHomes } from '../utils/constants'
import { ProtectedRoute } from '../components/common/ProtectedRoute'
import { RoleLayout } from '../components/common/RoleLayout'
import { Loader } from '../components/common/Loader'
import { Login } from '../pages/auth/Login'
import { Register } from '../pages/auth/Register'
import { ForgotPassword } from '../pages/auth/ForgotPassword'
import { AdminDashboard } from '../pages/admin/AdminDashboard'
import { ManageStores } from '../pages/admin/ManageStores'
import { AddStore } from '../pages/admin/AddStore'
import { EditStore } from '../pages/admin/EditStore'
import { ManageUsers } from '../pages/admin/ManageUsers'
import { AddUser } from '../pages/admin/AddUser'
import { UserDetails } from '../pages/admin/UserDetails'
import { EditUser } from '../pages/admin/EditUser'
import { UserDashboard } from '../pages/user/UserDashboard'
import { BrowseStores } from '../pages/user/BrowseStores'
import { MyRatings } from '../pages/user/MyRatings'
import { OwnerDashboard } from '../pages/owner/OwnerDashboard'
import { StoreRatings } from '../pages/owner/StoreRatings'
import { CustomerList } from '../pages/owner/CustomerList'
import { Profile } from '../pages/common/Profile'
import { ChangePassword } from '../pages/common/ChangePassword'
import { NotFound } from '../pages/common/NotFound'

function HomeRedirect() {
  const { user, ready } = useAuth()
  if (!ready) return <Loader label="Opening your RateSphere workspace…" />
  return <Navigate to={user ? roleHomes[user.role] : '/login'} replace />
}

export function AppRoutes() {
  return <Routes>
    <Route path="/" element={<HomeRedirect />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />

    <Route element={<ProtectedRoute roles={['ADMIN']} />}>
      <Route path="/admin" element={<RoleLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="stores" element={<ManageStores />} />
        <Route path="stores/new" element={<AddStore />} />
        <Route path="stores/:id/edit" element={<EditStore />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="users/new" element={<AddUser />} />
        <Route path="users/:id/edit" element={<EditUser />} />
        <Route path="users/:id" element={<UserDetails />} />
        <Route path="profile" element={<Profile />} />
        <Route path="password" element={<ChangePassword />} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute roles={['USER']} />}>
      <Route path="/user" element={<RoleLayout />}>
        <Route index element={<UserDashboard />} />
        <Route path="stores" element={<BrowseStores />} />
        <Route path="ratings" element={<MyRatings />} />
        <Route path="profile" element={<Profile />} />
        <Route path="password" element={<ChangePassword />} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute roles={['STORE_OWNER']} />}>
      <Route path="/owner" element={<RoleLayout />}>
        <Route index element={<OwnerDashboard />} />
        <Route path="ratings" element={<StoreRatings />} />
        <Route path="customers" element={<CustomerList />} />
        <Route path="profile" element={<Profile />} />
        <Route path="password" element={<ChangePassword />} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute />}>
      <Route path="/account" element={<RoleLayout />}>
        <Route path="profile" element={<Profile />} />
        <Route path="password" element={<ChangePassword />} />
      </Route>
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>
}
