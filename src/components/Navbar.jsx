import { Layout, Menu, Button, Space } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { clearAuth, getUser } from '../store/auth'

const { Header } = Layout

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const user = getUser()

  const items = [
    { key: '/dashboard', label: '首页' },
    { key: '/predict', label: '朝代预测' },
    { key: '/history', label: '历史记录' },
    { key: '/profile', label: '个人中心' },
  ]

  return (
    <Header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.88)',
        borderBottom: '1px solid #eee',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(12px)',
        paddingInline: 24,
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 800, color: '#7b3f00', minWidth: 260 }}>
        古典文学朝代预测系统
      </div>
      <Menu
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={items}
        onClick={({ key }) => navigate(key)}
        style={{ flex: 1, justifyContent: 'center', borderBottom: 'none', background: 'transparent' }}
      />
      <Space>
        <span style={{ color: '#5f4b32' }}>你好，{user?.username || '用户'}</span>
        <Button
          danger
          onClick={() => {
            clearAuth()
            navigate('/login')
          }}
        >
          退出登录
        </Button>
      </Space>
    </Header>
  )
}
