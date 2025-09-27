import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Card, Button, Space, message } from 'antd'
import { PlayCircleOutlined, PauseCircleOutlined, ReloadOutlined } from '@ant-design/icons'
import ResumeUpload from './ResumeUpload'
import ChatInterface from './ChatInterface'
import Timer from './Timer'
import ProgressBar from '../common/ProgressBar'
import { 
  startNewSession, 
  startInterview, 
  pauseInterview, 
  resumeInterview, 
  resetSession,
  setQuestions,
  setFinalScore,
  setSummary
} from '../../store/slices/interviewSlice'
import { addCandidate } from '../../store/slices/candidateSlice'
import { aiService } from '../../services/aiService'
import { INTERVIEW_STATES } from '../../utils/constants'

const IntervieweeTab = () => {
  const dispatch = useDispatch()
  const { 
    sessionId, 
    candidateInfo, 
    interviewState, 
    currentQuestionIndex, 
    questions,
    answers,
    isTimerRunning,
    finalScore,
    summary
  } = useSelector((state) => state.interview)

  const [loading, setLoading] = useState(false)

  const handleStartNewSession = () => {
    dispatch(startNewSession())
  }

  const handleStartInterview = async () => {
    // Validate candidate info
    const { name, email, phone } = candidateInfo
    if (!name || !email || !phone) {
      message.error('Please provide all required information before starting the interview')
      return
    }

    setLoading(true)
    try {
      // Generate questions using AI service
      const generatedQuestions = await aiService.generateQuestions(candidateInfo.resumeText)
      dispatch(setQuestions(generatedQuestions))
      dispatch(startInterview())
      message.success('Interview started! Answer each question within the time limit.')
    } catch (error) {
      message.error('Failed to generate questions. Please try again.')
      console.error('Error starting interview:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePauseInterview = () => {
    dispatch(pauseInterview())
    message.info('Interview paused. You can resume anytime.')
  }

  const handleResumeInterview = () => {
    dispatch(resumeInterview())
    message.success('Interview resumed!')
  }

  const handleRestartSession = () => {
    dispatch(resetSession())
    message.success('Session reset. You can start a new interview.')
  }

  // Handle interview completion
  useEffect(() => {
    if (interviewState === INTERVIEW_STATES.COMPLETED && questions.length > 0 && answers.length === questions.length) {
      handleInterviewCompletion()
    }
  }, [interviewState, answers.length, questions.length])

  const handleInterviewCompletion = async () => {
    setLoading(true)
    try {
      // Generate final evaluation using AI service
      const evaluation = await aiService.generateFinalSummary(candidateInfo, questions, answers)

      dispatch(setFinalScore(evaluation.score))
      dispatch(setSummary(evaluation.summary))

      // Add candidate to the dashboard
      dispatch(addCandidate({
        sessionId,
        ...candidateInfo,
        questions,
        answers,
        evaluations: evaluation.evaluations,
        finalScore: evaluation.score,
        summary: evaluation.summary,
        completedAt: new Date().toISOString()
      }))

      message.success(`Interview completed! Your score: ${evaluation.score}/100`)
    } catch (error) {
      message.error('Error processing interview results')
      console.error('Error completing interview:', error)
    } finally {
      setLoading(false)
    }
  }

  const renderContent = () => {
    switch (interviewState) {
      case INTERVIEW_STATES.NOT_STARTED:
        return (
          <div style={{ textAlign: 'center', padding: '48px 24px' }}>
            <h2>Welcome to AI-Powered Interview Assistant</h2>
            <p style={{ marginBottom: '24px', color: '#666' }}>
              Start a new interview session to begin your technical assessment
            </p>
            <Button 
              type="primary" 
              size="large"
              icon={<PlayCircleOutlined />}
              onClick={handleStartNewSession}
            >
              Start New Interview
            </Button>
          </div>
        )

      case INTERVIEW_STATES.COLLECTING_INFO:
        return (
          <div>
            <ResumeUpload />
            <div style={{ textAlign: 'center', marginTop: '24px' }}>
              <Button 
                type="primary" 
                size="large"
                loading={loading}
                onClick={handleStartInterview}
                disabled={!candidateInfo.name || !candidateInfo.email || !candidateInfo.phone}
              >
                Start Interview
              </Button>
            </div>
          </div>
        )

      case INTERVIEW_STATES.IN_PROGRESS:
      case INTERVIEW_STATES.PAUSED:
        return (
          <div>
            <ProgressBar />
            {questions.length > 0 && currentQuestionIndex < questions.length && (
              <Timer questionType={questions[currentQuestionIndex]?.type} />
            )}
            <ChatInterface />
            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <Space>
                {isTimerRunning ? (
                  <Button 
                    icon={<PauseCircleOutlined />}
                    onClick={handlePauseInterview}
                  >
                    Pause Interview
                  </Button>
                ) : interviewState === INTERVIEW_STATES.PAUSED && (
                  <Button 
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    onClick={handleResumeInterview}
                  >
                    Resume Interview
                  </Button>
                )}
                <Button 
                  icon={<ReloadOutlined />}
                  onClick={handleRestartSession}
                >
                  Restart
                </Button>
              </Space>
            </div>
          </div>
        )

      case INTERVIEW_STATES.COMPLETED:
        return (
          <div style={{ textAlign: 'center', padding: '48px 24px' }}>
            <div style={{ marginBottom: '32px' }}>
              <h2>Interview Completed! 🎉</h2>
              <div style={{ fontSize: '48px', margin: '16px 0', color: '#1890ff' }}>
                {finalScore}/100
              </div>
              <Card style={{ marginTop: '24px', textAlign: 'left' }}>
                <h3>Summary</h3>
                <p>{summary}</p>
              </Card>
            </div>
            <Button 
              type="primary" 
              size="large"
              icon={<PlayCircleOutlined />}
              onClick={handleStartNewSession}
            >
              Start Another Interview
            </Button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      {renderContent()}
    </div>
  )
}

export default IntervieweeTab