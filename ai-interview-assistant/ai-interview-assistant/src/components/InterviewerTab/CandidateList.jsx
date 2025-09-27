import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { 
  Card, 
  List, 
  Avatar, 
  Badge, 
  Input, 
  Select, 
  Space, 
  Button, 
  Empty,
  Tag,
  Tooltip
} from 'antd'
import { 
  SearchOutlined, 
  SortAscendingOutlined, 
  SortDescendingOutlined,
  UserOutlined,
  DeleteOutlined
} from '@ant-design/icons'
import { 
  selectCandidate, 
  setSearchTerm, 
  setSortBy, 
  setSortOrder,
  deleteCandidate 
} from '../../store/slices/candidateSlice'

const { Search } = Input
const { Option } = Select

const CandidateList = () => {
  const dispatch = useDispatch()
  const { 
    candidates, 
    selectedCandidate, 
    searchTerm, 
    sortBy, 
    sortOrder 
  } = useSelector((state) => state.candidate)

  // Filter and sort candidates
  const filteredAndSortedCandidates = React.useMemo(() => {
    let filtered = candidates.filter(candidate => 
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return filtered.sort((a, b) => {
      let comparison = 0

      switch (sortBy) {
        case 'score':
          comparison = (b.finalScore || 0) - (a.finalScore || 0)
          break
        case 'name':
          comparison = a.name.localeCompare(b.name)
          break
        case 'date':
          comparison = new Date(b.createdAt) - new Date(a.createdAt)
          break
        default:
          comparison = 0
      }

      return sortOrder === 'desc' ? comparison : -comparison
    })
  }, [candidates, searchTerm, sortBy, sortOrder])

  const getScoreBadge = (score) => {
    if (score >= 80) return { status: 'success', text: 'Excellent' }
    if (score >= 60) return { status: 'processing', text: 'Good' }
    if (score >= 40) return { status: 'warning', text: 'Average' }
    return { status: 'error', text: 'Poor' }
  }

  const handleCandidateSelect = (candidate) => {
    dispatch(selectCandidate(candidate))
  }

  const handleDeleteCandidate = (candidateId, e) => {
    e.stopPropagation()
    dispatch(deleteCandidate(candidateId))
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <Card 
      title="Candidates" 
      style={{ height: '100%' }}
      bodyStyle={{ height: 'calc(100% - 57px)', overflow: 'hidden' }}
    >
      <Space direction="vertical" size="middle" style={{ width: '100%', height: '100%' }}>
        {/* Search and Filters */}
        <div>
          <Search
            placeholder="Search by name or email"
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            style={{ marginBottom: '12px' }}
            prefix={<SearchOutlined />}
          />

          <Space style={{ width: '100%', justifyContent: 'space-between' }}>
            <Select
              value={sortBy}
              onChange={(value) => dispatch(setSortBy(value))}
              style={{ width: '120px' }}
            >
              <Option value="score">Score</Option>
              <Option value="name">Name</Option>
              <Option value="date">Date</Option>
            </Select>

            <Button
              icon={sortOrder === 'desc' ? <SortDescendingOutlined /> : <SortAscendingOutlined />}
              onClick={() => dispatch(setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc'))}
              size="small"
            />
          </Space>
        </div>

        {/* Candidates List */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {filteredAndSortedCandidates.length === 0 ? (
            <Empty
              description={
                candidates.length === 0 
                  ? "No candidates yet" 
                  : "No candidates match your search"
              }
            />
          ) : (
            <List
              itemLayout="vertical"
              dataSource={filteredAndSortedCandidates}
              renderItem={(candidate) => {
                const scoreBadge = getScoreBadge(candidate.finalScore || 0)
                const isSelected = selectedCandidate?.id === candidate.id

                return (
                  <List.Item
                    className={`candidate-card ${isSelected ? 'selected' : ''}`}
                    style={{
                      padding: '16px',
                      marginBottom: '12px',
                      cursor: 'pointer',
                      border: isSelected ? '2px solid #1890ff' : '1px solid #f0f0f0',
                      borderRadius: '8px',
                      background: isSelected ? '#f0f8ff' : 'white'
                    }}
                    onClick={() => handleCandidateSelect(candidate)}
                    actions={[
                      <Tooltip title="Delete candidate">
                        <Button
                          type="text"
                          danger
                          size="small"
                          icon={<DeleteOutlined />}
                          onClick={(e) => handleDeleteCandidate(candidate.id, e)}
                        />
                      </Tooltip>
                    ]}
                  >
                    <List.Item.Meta
                      avatar={
                        <Badge count={candidate.finalScore || 0} showZero>
                          <Avatar icon={<UserOutlined />} size="large" />
                        </Badge>
                      }
                      title={
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span>{candidate.name}</span>
                          <Tag color={scoreBadge.status === 'success' ? 'green' : 
                                     scoreBadge.status === 'processing' ? 'blue' :
                                     scoreBadge.status === 'warning' ? 'orange' : 'red'}>
                            {scoreBadge.text}
                          </Tag>
                        </div>
                      }
                      description={
                        <div>
                          <div style={{ fontSize: '12px', color: '#666' }}>
                            {candidate.email}
                          </div>
                          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                            Completed: {formatDate(candidate.completedAt || candidate.createdAt)}
                          </div>
                          <div style={{ 
                            fontSize: '14px', 
                            fontWeight: '500', 
                            color: '#1890ff',
                            marginTop: '8px'
                          }}>
                            Score: {candidate.finalScore || 0}/100
                          </div>
                        </div>
                      }
                    />
                  </List.Item>
                )
              }}
            />
          )}
        </div>
      </Space>
    </Card>
  )
}

export default CandidateList