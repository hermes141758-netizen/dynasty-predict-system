import { Navigate } from 'react-router-dom'
import { isLogin } from '../store/auth'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import Predict from '../pages/Predict'
import History from '../pages/History'
import Profile from '../pages/Profile'

function PrivateRoute({ children }) {
  return isLogin() ? children : <Navigate to="/login" replace />
}

const routes = [
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/dashboard', element: <PrivateRoute><Dashboard /></PrivateRoute> },
  { path: '/predict', element: <PrivateRoute><Predict /></PrivateRoute> },
  { path: '/history', element: <PrivateRoute><History /></PrivateRoute> },
  { path: '/profile', element: <PrivateRoute><Profile /></PrivateRoute> },
  { path: '*', element: <Navigate to="/login" replace /> }
]

export default routes
