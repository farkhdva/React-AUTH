import React from 'react'
import { isAutentificate } from '../../auth/auth'
import { Navigate } from 'react-router-dom'

function PrivateRoute({children}) {
  return isAutentificate() ? children : <Navigate to="/login"/>
}

export default PrivateRoute