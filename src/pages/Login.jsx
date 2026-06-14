import { Button, Form, Input, message } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import request from '../api/request'
import { setAuth } from '../store/auth'
import AuthLayout from '../components/AuthLayout'

export default function Login() {
  const navigate = useNavigate()

  const onFinish = async (values) => {
    try {
      const res = await request.post('/auth/login', values)
      setAuth(res.data.token, res.data.user)
      message.success('登录成功')
      navigate('/dashboard')
    } catch (err) {
      message.error(err.message || '登录失败')
    }
  }

  return (
    <AuthLayout title="用户登录">
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item label="用户名" name="username" rules={[{ required: true, message: '请输入用户名' }]}>
          <Input size="large" />
        </Form.Item>
        <Form.Item label="密码" name="password" rules={[{ required: true, message: '请输入密码' }]}>
          <Input.Password size="large" />
        </Form.Item>
        <Button type="primary" htmlType="submit" size="large" block>
          登录
        </Button>
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          还没有账号？<Link to="/register">去注册</Link>
        </div>
      </Form>
    </AuthLayout>
  )
}
