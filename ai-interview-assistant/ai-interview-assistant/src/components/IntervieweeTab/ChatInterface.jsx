import React, { useState, useRef, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Card, Input, Button, Space, Avatar, message } from 'antd'
import { SendOutlined, RobotOutlined, UserOutlined } from '@ant-design/icons'
import { submitAnswer, stopTimer } from '../../store/slices/interviewSlice'
import { INTERVIEW_STATES } from '../../utils/constants'

const { TextArea } = Input

const ChatInterface = () => {
  const dispatch = useDispatch()
  const {
    interviewState,
    currentQuestionIndex,
    questions,
    answers,
    timeRemaining,
    isTimerRunning
  } = useSelector((state) => state.interview)

  const [currentAnswer, setCurrentAnswer] = useState('')
  const [messages, setMessages] = useState([])
  const messagesEndRef = useRef(null)

  // Initialize chat with first question
  useEffect(() => {
    if (questions.length > 0 && messages.length === 0) {
      const firstQuestion = questions[0]
      setMessages([
        {
          type: 'assistant',
          content: `Question ${currentQuestionIndex + 1} of ${questions.length}: ${firstQuestion.question}`,
          timestamp: new Date().toISOString(),
          questionIndex: 0
        }
      ])
    }
  }, [questions, messages.length, currentQuestionIndex])

  // Add new question when currentQuestionIndex changes
  useEffect(() => {
    if (questions.length > 0 && currentQuestionIndex < questions.length) {
      const question = questions[currentQuestionIndex]
      const existingQuestionMessage = messages.find(msg => msg.questionIndex === currentQuestionIndex)

      if (!existingQuestionMessage) {
        setMessages(prev => [...prev, {
          type: 'assistant',
          content: `Question ${currentQuestionIndex + 1} of ${questions.length}: ${question.question}`,
          timestamp: new Date().toISOString(),
          questionIndex: currentQuestionIndex
        }])
        setCurrentAnswer('')
      }
    }
  }, [currentQuestionIndex, questions, messages])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Auto-submit when timer runs out
  useEffect(() => {
    if (timeRemaining === 0 && isTimerRunning && currentAnswer.trim()) {
      handleSubmitAnswer(true) // Auto-submit
    } else if (timeRemaining === 0 && isTimerRunning) {
      handleSubmitAnswer(true, 'No answer provided due to timeout.')
    }
  }, [timeRemaining, isTimerRunning, currentAnswer])

  const handleSubmitAnswer = (isAutoSubmit = false, defaultAnswer = '') => {
    const answerText = defaultAnswer || currentAnswer.trim()

    if (!answerText && !isAutoSubmit) {
      message.warning('Please provide an answer before submitting')
      return
    }

    const currentTime = questions[currentQuestionIndex]?.timeLimit || 0
    const timeSpent = currentTime - timeRemaining

    // Add user message to chat
    setMessages(prev => [...prev, {
      type: 'user',
      content: answerText || 'No answer provided',
      timestamp: new Date().toISOString(),
      questionIndex: currentQuestionIndex
    }])

    // Submit answer to Redux
    dispatch(submitAnswer({
      answer: answerText,
      timeSpent,
      questionIndex: currentQuestionIndex
    }))

    dispatch(stopTimer())
    setCurrentAnswer('')

    // Show feedback message
    if (isAutoSubmit) {
      message.info('Time up! Answer submitted automatically.')
    } else {
      message.success('Answer submitted successfully!')
    }

    // Add completion message if this was the last question
    if (currentQuestionIndex === questions.length - 1) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          type: 'assistant',
          content: 'Thank you! You have completed all questions. Your interview is being evaluated...',
          timestamp: new Date().toISOString(),
          isSystemMessage: true
        }])
      }, 500)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmitAnswer()
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const getDifficultyColor = (questionIndex) => {
    if (questionIndex < 2) return '#52c41a' // Easy - Green
    if (questionIndex < 4) return '#fa8c16' // Medium - Orange
    return '#ff4d4f' // Hard - Red
  }

  const canSubmit = interviewState === INTERVIEW_STATES.IN_PROGRESS && 
                   currentQuestionIndex < questions.length &&
                   !answers.find(a => a.questionIndex === currentQuestionIndex)

  return (
    <Card className="chat-container">
      {/* Messages Area */}
      <div className="chat-messages">
        {messages.map((message, index) => (
          <div key={index} className={`chat-message ${message.type}`}>
            <div className={`message-avatar ${message.type}`}>
              {message.type === 'assistant' ? (
                <RobotOutlined />
              ) : (
                <UserOutlined />
              )}
            </div>
            <div>
              <div className={`message-content ${message.type}`}>
                {message.content}
                {message.type === 'assistant' && message.questionIndex !== undefined && (
                  <div style={{ 
                    marginTop: '8px', 
                    fontSize: '12px', 
                    opacity: 0.8 
                  }}>
                    <span 
                      style={{ 
                        background: getDifficultyColor(message.questionIndex),
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '11px'
                      }}
                    >
                      {message.questionIndex < 2 ? 'EASY' : 
                       message.questionIndex < 4 ? 'MEDIUM' : 'HARD'}
                    </span>
                  </div>
                )}
              </div>
              <div className="message-time">
                {formatTime(message.timestamp)}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      {canSubmit && (
        <div style={{ padding: '16px', borderTop: '1px solid #f0f0f0' }}>
          <Space.Compact style={{ width: '100%' }}>
            <TextArea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your answer here... (Press Enter to submit, Shift+Enter for new line)"
              autoSize={{ minRows: 2, maxRows: 4 }}
              style={{ borderRadius: '6px 0 0 6px' }}
            />
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={() => handleSubmitAnswer()}
              disabled={!currentAnswer.trim()}
              style={{ 
                borderRadius: '0 6px 6px 0',
                height: 'auto',
                minHeight: '64px'
              }}
            >
              Submit
            </Button>
          </Space.Compact>
          <div style={{ 
            fontSize: '12px', 
            color: '#666', 
            marginTop: '8px',
            textAlign: 'center'
          }}>
            Question {currentQuestionIndex + 1} of {questions.length} • 
            Time remaining: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
          </div>
        </div>
      )}

      {/* Interview completed message */}
      {interviewState === INTERVIEW_STATES.COMPLETED && (
        <div style={{ 
          padding: '16px', 
          borderTop: '1px solid #f0f0f0',
          textAlign: 'center',
          background: '#f6ffed'
        }}>
          <div style={{ color: '#52c41a', fontWeight: '500' }}>
            Interview completed! Check your results above.
          </div>
        </div>
      )}
    </Card>
  )
}

export default ChatInterface