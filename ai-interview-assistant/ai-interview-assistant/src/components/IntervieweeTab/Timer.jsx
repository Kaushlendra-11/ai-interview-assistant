import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Card, Progress } from 'antd'
import { ClockCircleOutlined, WarningOutlined } from '@ant-design/icons'
import { setTimer, startTimer } from '../../store/slices/interviewSlice'
import { TIME_LIMITS, QUESTION_TYPES } from '../../utils/constants'
import { formatTime } from '../../utils/helpers'

const Timer = ({ questionType }) => {
  const dispatch = useDispatch()
  const { timeRemaining, isTimerRunning, interviewState } = useSelector((state) => state.interview)

  const totalTime = TIME_LIMITS[questionType] || 60
  const isWarning = timeRemaining <= 10 && timeRemaining > 0
  const isTimeUp = timeRemaining === 0

  // Start timer when component mounts
  useEffect(() => {
    if (interviewState === 'in_progress') {
      dispatch(startTimer())
    }
  }, [dispatch, interviewState])

  // Timer countdown logic
  useEffect(() => {
    let interval = null

    if (isTimerRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        dispatch(setTimer(timeRemaining - 1))
      }, 1000)
    } else if (timeRemaining === 0) {
      clearInterval(interval)
    }

    return () => clearInterval(interval)
  }, [isTimerRunning, timeRemaining, dispatch])

  const getProgressColor = () => {
    if (isTimeUp) return '#ff4d4f'
    if (isWarning) return '#fa8c16' 
    return '#1890ff'
  }

  const getProgressPercent = () => {
    return ((totalTime - timeRemaining) / totalTime) * 100
  }

  const getDifficultyInfo = () => {
    switch (questionType) {
      case QUESTION_TYPES.EASY:
        return { label: 'Easy Question', color: '#52c41a' }
      case QUESTION_TYPES.MEDIUM:
        return { label: 'Medium Question', color: '#fa8c16' }
      case QUESTION_TYPES.HARD:
        return { label: 'Hard Question', color: '#ff4d4f' }
      default:
        return { label: 'Question', color: '#1890ff' }
    }
  }

  const difficultyInfo = getDifficultyInfo()

  return (
    <Card 
      className={`timer-container ${isWarning ? 'timer-warning' : ''}`}
      style={{ 
        marginBottom: '16px',
        background: isWarning ? '#fff2f0' : '#fff9e6',
        borderColor: isWarning ? '#ffccc7' : '#ffe58f'
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div className="timer-label" style={{ color: difficultyInfo.color }}>
          {difficultyInfo.label} • {totalTime}s Time Limit
        </div>

        <div style={{ margin: '12px 0' }}>
          <div 
            className="timer-display"
            style={{ 
              color: isTimeUp ? '#ff4d4f' : isWarning ? '#fa8c16' : '#1890ff',
              fontSize: isWarning ? '28px' : '24px',
              fontWeight: 'bold'
            }}
          >
            {isWarning && <WarningOutlined style={{ marginRight: '8px' }} />}
            {isTimeUp ? (
              'TIME UP!'
            ) : (
              <>
                <ClockCircleOutlined style={{ marginRight: '8px' }} />
                {formatTime(timeRemaining)}
              </>
            )}
          </div>
        </div>

        <Progress
          percent={getProgressPercent()}
          strokeColor={getProgressColor()}
          size="small"
          showInfo={false}
          style={{ maxWidth: '300px', margin: '0 auto' }}
        />

        <div style={{ 
          fontSize: '12px', 
          color: '#666', 
          marginTop: '8px' 
        }}>
          {isTimeUp ? (
            'Answer will be auto-submitted'
          ) : isWarning ? (
            `Only ${timeRemaining} seconds left!`
          ) : (
            `${timeRemaining} seconds remaining`
          )}
        </div>
      </div>
    </Card>
  )
}

export default Timer