import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'

const initialState = {
  currentSession: null,
  sessionId: null,
  candidateInfo: {
    name: '',
    email: '',
    phone: '',
    resumeFile: null
  },
  interviewState: 'not_started', // not_started, collecting_info, in_progress, completed, paused
  currentQuestionIndex: 0,
  questions: [],
  answers: [],
  timeRemaining: 0,
  isTimerRunning: false,
  showWelcomeBack: false,
  finalScore: null,
  summary: ''
}

const interviewSlice = createSlice({
  name: 'interview',
  initialState,
  reducers: {
    startNewSession: (state) => {
      state.sessionId = uuidv4()
      state.interviewState = 'collecting_info'
      state.currentQuestionIndex = 0
      state.questions = []
      state.answers = []
      state.timeRemaining = 0
      state.isTimerRunning = false
      state.finalScore = null
      state.summary = ''
      state.candidateInfo = {
        name: '',
        email: '',
        phone: '',
        resumeFile: null
      }
    },

    setCandidateInfo: (state, action) => {
      state.candidateInfo = { ...state.candidateInfo, ...action.payload }
    },

    setResumeFile: (state, action) => {
      state.candidateInfo.resumeFile = action.payload
    },

    startInterview: (state) => {
      state.interviewState = 'in_progress'
      state.currentQuestionIndex = 0
    },

    setQuestions: (state, action) => {
      state.questions = action.payload
      // Set timer for first question
      if (action.payload.length > 0) {
        const firstQuestion = action.payload[0]
        state.timeRemaining = firstQuestion.timeLimit
      }
    },

    submitAnswer: (state, action) => {
      const { answer, timeSpent } = action.payload
      state.answers.push({
        questionIndex: state.currentQuestionIndex,
        answer,
        timeSpent,
        timestamp: new Date().toISOString()
      })

      // Move to next question or complete interview
      if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex += 1
        const nextQuestion = state.questions[state.currentQuestionIndex]
        state.timeRemaining = nextQuestion.timeLimit
      } else {
        state.interviewState = 'completed'
        state.isTimerRunning = false
      }
    },

    setTimer: (state, action) => {
      state.timeRemaining = action.payload
    },

    startTimer: (state) => {
      state.isTimerRunning = true
    },

    stopTimer: (state) => {
      state.isTimerRunning = false
    },

    pauseInterview: (state) => {
      state.interviewState = 'paused'
      state.isTimerRunning = false
    },

    resumeInterview: (state) => {
      state.interviewState = 'in_progress'
      state.isTimerRunning = true
    },

    setFinalScore: (state, action) => {
      state.finalScore = action.payload
    },

    setSummary: (state, action) => {
      state.summary = action.payload
    },

    checkForUnfinishedSession: (state) => {
      if (state.sessionId && state.interviewState === 'paused') {
        state.showWelcomeBack = true
      }
    },

    hideWelcomeBack: (state) => {
      state.showWelcomeBack = false
    },

    resetSession: (state) => {
      Object.assign(state, initialState)
    }
  }
})

export const {
  startNewSession,
  setCandidateInfo,
  setResumeFile,
  startInterview,
  setQuestions,
  submitAnswer,
  setTimer,
  startTimer,
  stopTimer,
  pauseInterview,
  resumeInterview,
  setFinalScore,
  setSummary,
  checkForUnfinishedSession,
  hideWelcomeBack,
  resetSession
} = interviewSlice.actions

export default interviewSlice.reducer