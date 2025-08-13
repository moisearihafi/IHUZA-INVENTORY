"use client"

import { useAuth } from "../../context/AuthContext"
import { Navigate, useLocation } from "react-router-dom"
import Auth from "../auth/Auth"

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  console.log("ProtectedRoute: isAuthenticated =", isAuthenticated, "loading =", loading)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    // Redirect to login page, preserving the location they came from
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

export default ProtectedRoute
