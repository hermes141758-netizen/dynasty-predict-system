import { useEffect, useState } from 'react'
import { Col, Row, Statistic, Tag, Typography } from 'antd'
import request from '../api/request'
import PageCard from '../components/PageCard'

const { Paragraph } = Typography

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_predictions: 0,
    avg_confidence: 0,
    dynasty_distribution: {},
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await request.get('/user/stats')
      setStats(res.data)
    } catch {
      // ignore for first load before login edge cases
    }
  }

  return (
    <div>
      <PageCard title="系统概览">
        <Row gutter={16}>
          <Col xs={24} md={8}><Statistic title="总预测次数" value={stats.total_predictions} /></Col>
          <Col xs={24} md={8}><Statistic title="平均置信度" value={stats.avg_confidence} precision={4} /></Col>
          <Col xs={24} md={8}><Statistic title="朝代类别数" value={Object.keys(stats.dynasty_distribution || {}).length} /></Col>
        </Row>
      </PageCard>

      <PageCard title="系统简介">
        <Paragraph>
          本系统用于对中国古典文学文本进行朝代预测。你可以输入诗词、散文、小说片段等内容，
          调用你后续接入的改进 FastText 模型进行推断，并自动保存个人预测历史。
        </Paragraph>
      </PageCard>

      <PageCard title="朝代分布">
        {Object.keys(stats.dynasty_distribution || {}).length ? (
          Object.entries(stats.dynasty_distribution).map(([key, value]) => (
            <Tag key={key} color="gold" style={{ marginBottom: 8, fontSize: 15, padding: '6px 10px' }}>
              {key}：{value}
            </Tag>
          ))
        ) : (
          <p>暂无数据</p>
        )}
      </PageCard>
    </div>
  )
}
