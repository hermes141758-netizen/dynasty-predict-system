import { useEffect, useState } from 'react'
import { Descriptions } from 'antd'
import request from '../api/request'
import PageCard from '../components/PageCard'

export default function Profile() {
  const [profile, setProfile] = useState({})

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const res = await request.get('/user/profile')
      setProfile(res.data)
    } catch {
      setProfile({})
    }
  }

  return (
    <PageCard title="个人中心">
      <Descriptions bordered column={1}>
        <Descriptions.Item label="用户ID">{profile.id}</Descriptions.Item>
        <Descriptions.Item label="用户名">{profile.username}</Descriptions.Item>
        <Descriptions.Item label="邮箱">{profile.email}</Descriptions.Item>
        <Descriptions.Item label="注册时间">{profile.created_at}</Descriptions.Item>
      </Descriptions>
    </PageCard>
  )
}
