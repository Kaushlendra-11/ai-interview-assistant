// Question difficulties and time limits
export const QUESTION_TYPES = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard'
}

export const TIME_LIMITS = {
  [QUESTION_TYPES.EASY]: 20, // seconds
  [QUESTION_TYPES.MEDIUM]: 60,
  [QUESTION_TYPES.HARD]: 120
}

export const QUESTION_COUNTS = {
  [QUESTION_TYPES.EASY]: 2,
  [QUESTION_TYPES.MEDIUM]: 2,
  [QUESTION_TYPES.HARD]: 2
}

export const TOTAL_QUESTIONS = Object.values(QUESTION_COUNTS).reduce((sum, count) => sum + count, 0)

// Interview states
export const INTERVIEW_STATES = {
  NOT_STARTED: 'not_started',
  COLLECTING_INFO: 'collecting_info',
  IN_PROGRESS: 'in_progress',
  PAUSED: 'paused',
  COMPLETED: 'completed'
}

// File types
export const ACCEPTED_FILE_TYPES = {
  PDF: 'application/pdf',
  DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
}

// API endpoints (you can replace these with your actual AI service endpoints)
export const API_ENDPOINTS = {
  GENERATE_QUESTIONS: '/api/generate-questions',
  EVALUATE_ANSWER: '/api/evaluate-answer',
  GENERATE_SUMMARY: '/api/generate-summary'
}

// Scoring
export const SCORING = {
  MAX_SCORE: 100,
  MIN_SCORE: 0,
  QUESTION_WEIGHTS: {
    [QUESTION_TYPES.EASY]: 10,
    [QUESTION_TYPES.MEDIUM]: 20,
    [QUESTION_TYPES.HARD]: 30
  }
}