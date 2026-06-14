import { Layout } from 'antd'
import { useLocation, useRoutes } from 'react-router-dom'
import routes from './router'
import Navbar from './components/Navbar'

export default function App() {
  const element = useRoutes(routes)
  const location = useLocation()
  const isAuthPage = ['/login', '/register'].includes(location.pathname)

  if (isAuthPage) return element

  return (
    <Layout style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f7f1e8 0%, #f8f5f0 100%)' }}>
      <Navbar />
      <Layout.Content style={{ padding: '24px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        {element}
      </Layout.Content>
    </Layout>
  )
}
