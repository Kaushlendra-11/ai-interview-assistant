import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { 
  Card, 
  Descriptions, 
  Timeline, 
  Tag, 
  Space, 
  Avatar, 
  Button,
  Collapse,
  Progress,
  Divider
} from 'antd'
import { 
  UserOutlined, 
  MailOutlined, 
  PhoneOutlined,
  FileTextOutlined,
  CloseOutlined,
  QuestionCircleOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined
} from '@ant-design/icons'
import { selectCandidate } from '../../store/slices/candidateSlice'
import { formatTime } from '../../utils/helpers'

const { Panel } = Collapse

const CandidateDetails = () => {
  const dispatch = useDispatch()
  const { selectedCandidate } = useSelector((state) => state.candidate)

  if (!selectedCandidate) {
    return null
  }

  const {
    name,
    email, 
    phone,
    finalScore,
    summary,
    questions,
    answers,
    evaluations,
    completedAt,
    resumeFile
  } = selectedCandidate

  const handleClose = () => {
    dispatch(selectCandidate(null))
  }

  const getScoreColor = (score) => {
    if (score >= 80) return '#52c41a'
    if (score >= 60) return '#1890ff' 
    if (score >= 40) return '#fa8c16'
    return '#ff4d4f'
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return '#52c41a'
      case 'medium': return '#fa8c16'
      case 'hard': return '#ff4d4f'
      default: return '#1890ff'
    }
  }

  const formatTimeSpent = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  const getQuestionStats = () => {
    if (!evaluations || evaluations.length === 0) return { avgScore: 0, totalTime: 0 }

    const avgScore = evaluations.reduce((sum, eval) => sum + eval.score, 0) / evaluations.length
    const totalTime = answers.reduce((sum, answer) => sum + (answer.timeSpent || 0), 0)

    return { avgScore: Math.round(avgScore), totalTime }
  }

  const { avgScore, totalTime } = getQuestionStats()

  return (
    <Card 
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Space>
            <Avatar icon={<UserOutlined />} />
            <span>{name}</span>
          </Space>
          <Button 
            type="text" 
            icon={<CloseOutlined />} 
            onClick={handleClose}
          />
        </div>
      }
      style={{ height: '100%' }}
      bodyStyle={{ height: 'calc(100% - 57px)', overflow: 'auto' }}
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Basic Information */}
        <Descriptions title="Candidate Information" column={1} bordered size="small">
          <Descriptions.Item label={<><MailOutlined /> Email</>}>
            {email}
          </Descriptions.Item>
          <Descriptions.Item label={<><PhoneOutlined /> Phone</>}>
            {phone}
          </Descriptions.Item>
          <Descriptions.Item label={<><FileTextOutlined /> Resume</>}>
            {resumeFile ? resumeFile.name : 'No resume uploaded'}
          </Descriptions.Item>
          <Descriptions.Item label="Completed At">
            {new Date(completedAt).toLocaleString()}
          </Descriptions.Item>
        </Descriptions>

        {/* Score Overview */}
        <Card size="small">
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              fontSize: '48px', 
              fontWeight: 'bold', 
              color: getScoreColor(finalScore),
              marginBottom: '8px'
            }}>
              {finalScore}/100
            </div>
            <Progress 
              percent={finalScore} 
              strokeColor={getScoreColor(finalScore)}
              style={{ marginBottom: '16px' }}
            />
            <Space size="large">
              <div>
                <div style={{ fontSize: '20px', fontWeight: '500' }}>{avgScore}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>Avg Question Score</div>
              </div>
              <div>
                <div style={{ fontSize: '20px', fontWeight: '500' }}>{formatTimeSpent(totalTime)}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>Total Time</div>
              </div>
              <div>
                <div style={{ fontSize: '20px', fontWeight: '500' }}>{answers.length}/{questions.length}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>Questions Answered</div>
              </div>
            </Space>
          </div>
        </Card>

        {/* AI Summary */}
        <Card title="AI Summary" size="small">
          <p>{summary}</p>
        </Card>

        {/* Interview Timeline */}
        <Card title="Interview Timeline" size="small">
          <Collapse accordion>
            {questions.map((question, index) => {
              const answer = answers.find(a => a.questionIndex === index)
              const evaluation = evaluations?.find(e => e.questionIndex === index)

              return (
                <Panel 
                  key={index}
                  header={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <QuestionCircleOutlined />
                        <span>Question {index + 1}</span>
                        <Tag color={getDifficultyColor(question.type)}>
                          {question.type.toUpperCase()}
                        </Tag>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {evaluation && (
                          <Tag color={getScoreColor(evaluation.score)}>
                            {evaluation.score}/100
                          </Tag>
                        )}
                        {answer ? <CheckCircleOutlined style={{ color: '#52c41a' }} /> : 
                                 <ClockCircleOutlined style={{ color: '#fa8c16' }} />}
                      </div>
                    </div>
                  }
                >
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <div>
                      <h4>Question:</h4>
                      <p>{question.question}</p>
                    </div>

                    {answer && (
                      <div>
                        <h4>Answer:</h4>
                        <p>{answer.answer || 'No answer provided'}</p>
                        <div style={{ fontSize: '12px', color: '#666' }}>
                          Time spent: {formatTimeSpent(answer.timeSpent)} / {formatTimeSpent(question.timeLimit)}
                        </div>
                      </div>
                    )}

                    {evaluation && (
                      <div>
                        <h4>Evaluation:</h4>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span>Score: {evaluation.score}/100</span>
                          <Progress 
                            percent={evaluation.score} 
                            size="small" 
                            style={{ width: '200px' }}
                            strokeColor={getScoreColor(evaluation.score)}
                          />
                        </div>
                        {evaluation.feedback && (
                          <p style={{ marginTop: '8px', fontSize: '14px', color: '#666' }}>
                            {evaluation.feedback}
                          </p>
                        )}
                      </div>
                    )}
                  </Space>
                </Panel>
              )
            })}
          </Collapse>
        </Card>
      </Space>
    </Card>
  )
}

export default CandidateDetails