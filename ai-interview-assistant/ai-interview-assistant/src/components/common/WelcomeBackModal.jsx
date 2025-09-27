import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Modal, Button, Space, Typography } from 'antd'
import { PlayCircleOutlined, ReloadOutlined } from '@ant-design/icons'
import { hideWelcomeBack, resumeInterview, resetSession } from '../../store/slices/interviewSlice'

const { Title, Text } = Typography

const WelcomeBackModal = ({ visible }) => {
  const dispatch = useDispatch()
  const { 
    candidateInfo, 
    currentQuestionIndex, 
    questions 
  } = useSelector((state) => state.interview)

  const handleResume = () => {
    dispatch(hideWelcomeBack())
    dispatch(resumeInterview())
  }

  const handleRestart = () => {
    dispatch(hideWelcomeBack())
    dispatch(resetSession())
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <Modal
      title="Welcome Back!"
      open={visible}
      onCancel={() => dispatch(hideWelcomeBack())}
      footer={null}
      centered
      width={500}
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div style={{ textAlign: 'center' }}>
          <Title level={4}>Resume Your Interview</Title>
          <Text type="secondary">
            Hi {candidateInfo.name}, we found your unfinished interview session.
          </Text>
        </div>

        <div style={{ 
          background: '#f6f6f6', 
          padding: '16px', 
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{ marginBottom: '8px' }}>
            <strong>Progress:</strong> Question {currentQuestionIndex + 1} of {questions.length}
          </div>
          {currentQuestion && (
            <div style={{ fontSize: '14px', color: '#666' }}>
              Next: {currentQuestion.type.toUpperCase()} question
            </div>
          )}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Space size="large">
            <Button 
              type="primary" 
              icon={<PlayCircleOutlined />}
              size="large"
              onClick={handleResume}
            >
              Resume Interview
            </Button>
            <Button 
              icon={<ReloadOutlined />}
              size="large"
              onClick={handleRestart}
            >
              Start Over
            </Button>
          </Space>
        </div>

        <div style={{ fontSize: '12px', color: '#999', textAlign: 'center' }}>
          Your previous answers and progress have been saved
        </div>
      </Space>
    </Modal>
  )
}

export default WelcomeBackModal