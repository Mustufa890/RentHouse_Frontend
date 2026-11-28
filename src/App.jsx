import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Signup from './component/signup'
import Login from './component/login'
import ForgotPassword from './component/ForgotPassword'
import ResetPassword from './component/ResetPassword'
import ChangePassword from './component/ChangePassword'
import ProtectedRoute from './component/ProtectedRoute'
import { AuthProvider } from './Context/AuthContext'
import RoleBaseRoute from './component/RoleBaseRoute'
import AdminDashboard from './component/dashboard/AdminDashboard'
import AgencyDashboard from './component/dashboard/AgencyDashboard'
import BrokerDashboard from './component/dashboard/BrokerDashboard'
import OwnerDashboard from './component/dashboard/OwnerDashboard'
import Customerdashboard from './component/dashboard/Customerdashboard'
import BrowserProperties from './component/dashboard/BrowserProperties'
import PropertyCreate from './component/dashboard/PropertyCreate'
import MyProperties from './component/dashboard/MyProperties'
import OwnerBooking from './component/dashboard/OwnerBooking'
import MyBooking from './component/dashboard/MyBooking'
import { SocketProvider } from './Context/SocketContext'
import AgencyProfile from './component/dashboard/AgencyProfile'


function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Signup />
    },
    {
      path: '/login',
      element: <Login />
    },
    {
      path: '/ForgotPassword',
      element: <ForgotPassword />
    },
    {
      path: '/ResetPassword',
      element: <ResetPassword />
    },
    {
      path: '/ChangePassword',
      element: <ChangePassword />
    },
    {
      path: '/AdminDashboard',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Admin"]}>
            <AdminDashboard />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/AgencyDashboard',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Agency"]}>
            <AgencyDashboard />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/BrokerDashboard',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Broker"]}>
            <BrokerDashboard />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/OwnerDashboard',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Owner"]}>
            <OwnerDashboard />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/Customerdashboard',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Customer"]}>
            <Customerdashboard />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/properties',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Customer"]}>
            <BrowserProperties />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/create-property',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Owner", "Agency", "Broker"]}>
            <PropertyCreate />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/owner/properties',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Owner"]}>
            <MyProperties />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/owner/bookings',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Owner"]}>
            <OwnerBooking />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/my-bookings',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Customer"]}>
            <MyBooking />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/broker/properties',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Broker"]}>
            <MyProperties />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/broker/bookings',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Broker"]}>
            <OwnerBooking />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/agency/profile',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Agency"]}>
            <AgencyProfile />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/agency/brokers',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Agency"]}>
            <AgencyDashboard />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/agency/properties',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Agency"]}>
            <MyProperties />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
    {
      path: '/agency/bookings',
      element: (
        <ProtectedRoute>
          <RoleBaseRoute allowedRoles={["Agency"]}>
            <OwnerBooking />
          </RoleBaseRoute>
        </ProtectedRoute>
      )
    },
  ])

  return (
    <>
      <AuthProvider>
        <SocketProvider>
          <RouterProvider router={router} />
        </SocketProvider>
      </AuthProvider>
    </>
  )
}

export default App
