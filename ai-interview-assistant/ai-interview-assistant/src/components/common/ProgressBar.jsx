import React from 'react'
import { useSelector } from 'react-redux'
import { Card, Progress, Space, Tag } from 'antd'
import { CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons'

const ProgressBar = () => {
  const { 
    currentQuestionIndex, 
    questions, 
    answers 
  } = useSelector((state) => state.interview)

  if (questions.length === 0) return null

  const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100
  const completedQuestions = answers.length

  return (
    <Card className="progress-container" size="small">
      <Space direction="vertical" style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: '500' }}>Interview Progress</span>
          <span style={{ fontSize: '14px', color: '#666' }}>
            {completedQuestions}/{questions.length} completed
          </span>
        </div>

        <Progress 
          percent={progressPercent} 
          strokeColor={{
            '0%': '#1890ff',
            '100%': '#52c41a',
          }}
          style={{ marginBottom: '8px' }}
        />

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {questions.map((question, index) => {
            const isCompleted = answers.some(a => a.questionIndex === index)
            const isCurrent = index === currentQuestionIndex

            return (
              <Tag 
                key={index}
                color={
                  isCompleted ? 'success' : 
                  isCurrent ? 'processing' : 
                  'default'
                }
                icon={isCompleted ? <CheckCircleOutlined /> : <ClockCircleOutlined />}
              >
                Q{index + 1} ({question.type})
              </Tag>
            )
          })}
        </div>
      </Space>
    </Card>
  )
}

export default ProgressBar