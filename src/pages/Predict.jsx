import { useState } from 'react'
import { Button, Input, List, Progress, message, Tag, Space } from 'antd'
import request from '../api/request'
import PageCard from '../components/PageCard'

const { TextArea } = Input

export default function Predict() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handlePredict = async () => {
    //如果输入内容为空，提示用户输入文本
    if (!text.trim()) {
      message.warning('请输入文本')
      return
    }
    //设置加载状态为true，展示系统正在处理请求
    setLoading(true)
    try {
      //向后端发送post请求
      const res = await request.post('/predict', { text })
      setResult(res.data.result)
      message.success('预测成功，记录已保存')
    } catch (err) {
      message.error(err.message || '预测失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageCard title="古典文学朝代预测">
        <TextArea
          rows={10}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="请输入一段中国古典文学文本，例如诗词、散文、章回片段等"
        />
        <Space style={{ marginTop: 16 }}>
          <Button type="primary" size="large" loading={loading} onClick={handlePredict}>
            开始预测
          </Button>
          <Button size="large" onClick={() => { setText(''); setResult(null) }}>
            清空
          </Button>
        </Space>
      </PageCard>

      {result && (
        <PageCard title="预测结果">
          <p>预测朝代：<Tag color="processing">{result.label}</Tag></p>
          <p>置信度：{result.confidence}</p>
          <Progress percent={Number((result.confidence * 100).toFixed(2))} />
          <List
            header="Top 候选结果"
            dataSource={result.probabilities || []}
            renderItem={(item) => (
              <List.Item>
                <div style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{item.label}</span>
                    <span>{item.score}</span>
                  </div>
                  <Progress percent={Number((item.score * 100).toFixed(2))} showInfo={false} />
                </div>
              </List.Item>
            )}
          />
        </PageCard>
      )}
    </div>
  )
}
