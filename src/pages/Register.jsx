import { Button, Form, Input, message } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import request from '../api/request'
import AuthLayout from '../components/AuthLayout'

export default function Register() {
  const navigate = useNavigate()

  const onFinish = async (values) => {
    try {
      await request.post('/auth/register', values)
      message.success('注册成功，请登录')
      navigate('/login')
    } catch (err) {
      message.error(err.message || '注册失败')
    }
  }

  return (
    <AuthLayout title="用户注册">
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item label="用户名" name="username" rules={[{ required: true, message: '请输入用户名' }]}>
          <Input size="large" />
        </Form.Item>
        <Form.Item
          label="邮箱"
          name="email"
          rules={[
            { required: true, message: '请输入邮箱' },
            { type: 'email', message: '邮箱格式不正确' },
          ]}
        >
          <Input size="large" />
        </Form.Item>
        <Form.Item label="密码" name="password" rules={[{ required: true, message: '请输入密码' }]}>
          <Input.Password size="large" />
        </Form.Item>
        <Button type="primary" htmlType="submit" size="large" block>
          注册
        </Button>
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          已有账号？<Link to="/login">去登录</Link>
        </div>
      </Form>
    </AuthLayout>
  )
}
