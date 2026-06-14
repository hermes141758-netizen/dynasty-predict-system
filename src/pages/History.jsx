import { useEffect, useMemo, useState } from 'react'
import { Button, Input, Popconfirm, Select, Space, Table, Tag, message } from 'antd'
import request from '../api/request'
import PageCard from '../components/PageCard'

export default function History() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [keyword, setKeyword] = useState('')
  const [dynasty, setDynasty] = useState(undefined)

  useEffect(() => {
    fetchHistory()
  }, [])
  //生成朝代筛选选项
  const dynastyOptions = useMemo(() => {
    //创建集合（自动去重（Set））和数组（map）来提取 data 中所有非空的 predict_result 字段值，生成一个包含唯一朝代名称的数组
    const unique = [...new Set(data.map((item) => item.predict_result).filter(Boolean))]
    //格式化 遍历去重后的朝代数组
    return unique.map((item) => ({ label: item, value: item }))
  }, [data])
//发送获取历史记录
  const fetchHistory = async (params = {}) => {
    setLoading(true)
    try {
      const res = await request.get('/user/history', { params })
      setData(res.data.list || [])
    } catch (err) {
      setData([])
      message.error(err.message || '获取历史记录失败')
    } finally {
      setLoading(false)
    }
  }
//用于根据关键词并且和朝代筛选历史记录
  const handleSearch = () => {
    fetchHistory({ keyword: keyword.trim(), dynasty: dynasty || '' })
  }

  const handleReset = () => {
    setKeyword('')
    setDynasty(undefined)
    fetchHistory({ keyword: '', dynasty: '' })
  }

  const handleDelete = async (recordId) => {
    try {
      await request.delete(`/user/history/${recordId}`)
      message.success('删除成功')
      fetchHistory({ keyword: keyword.trim(), dynasty: dynasty || '' })
    } catch (err) {
      message.error(err.message || '删除失败')
    }
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 70 },
    { title: '文本内容', dataIndex: 'text_content', key: 'text_content', ellipsis: true },
    {
      title: '预测朝代',
      dataIndex: 'predict_result',
      key: 'predict_result',
      width: 120,
      render: (text) => <Tag color="gold">{text}</Tag>,
    },
    { title: '置信度', dataIndex: 'confidence', key: 'confidence', width: 100 },
    { title: '时间', dataIndex: 'created_at', key: 'created_at', width: 180 },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Popconfirm title="确认删除这条记录吗？" okText="删除" cancelText="取消" onConfirm={() => handleDelete(record.id)}>
          <Button danger size="small">删除</Button>
        </Popconfirm>
      ),
    },
  ]

  return (
    <PageCard
      title="历史预测记录"
      extra={<Tag color="processing">共 {data.length} 条</Tag>}
    >
      <Space wrap style={{ marginBottom: 16 }}>
        <Input
          allowClear
          placeholder="按文本关键词搜索"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ width: 240 }}
          onPressEnter={handleSearch}
        />
        <Select
          allowClear
          placeholder="按朝代筛选"
          value={dynasty}
          onChange={setDynasty}
          options={dynastyOptions}
          style={{ width: 180 }}
        />
        <Button type="primary" onClick={handleSearch} loading={loading}>搜索</Button>
        <Button onClick={handleReset}>重置</Button>
      </Space>

      <Table
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 6 }}
        locale={{ emptyText: '暂无符合条件的记录' }}
      />
    </PageCard>
  )
}
