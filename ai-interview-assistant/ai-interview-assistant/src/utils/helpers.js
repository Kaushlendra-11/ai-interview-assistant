import { QUESTION_TYPES, TIME_LIMITS } from './constants'

export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9]?\d{9,15}$/
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))
}

export const extractFieldsFromText = (text) => {
  const fields = {
    name: '',
    email: '',
    phone: ''
  }

  // Extract email
  const emailMatch = text.match(/[\w\.-]+@[\w\.-]+\.\w+/)
  if (emailMatch) {
    fields.email = emailMatch[0]
  }

  // Extract phone
  const phoneMatches = text.match(/(?:\+?\d{1,3}[\s\-]?)?(?:\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{4})/g)
  if (phoneMatches) {
    fields.phone = phoneMatches[0].replace(/[\s\-\(\)]/g, '')
  }

  // Extract name (this is more complex, using simple heuristics)
  const lines = text.split('\n').filter(line => line.trim().length > 0)
  for (const line of lines.slice(0, 5)) { // Check first 5 lines
    const trimmed = line.trim()
    if (trimmed.length > 2 && trimmed.length < 50 && 
        !trimmed.includes('@') && 
        !trimmed.match(/\d{3,}/) &&
        trimmed.split(' ').length <= 4) {
      fields.name = trimmed
      break
    }
  }

  return fields
}

export const generateQuestionSet = () => {
  // This is a mock function. In a real app, you'd call an AI service
  const questions = [
    // Easy questions
    {
      id: 1,
      type: QUESTION_TYPES.EASY,
      question: "What is React and what are its key features?",
      timeLimit: TIME_LIMITS[QUESTION_TYPES.EASY],
      expectedKeywords: ["virtual dom", "components", "jsx", "state", "props"]
    },
    {
      id: 2,
      type: QUESTION_TYPES.EASY,
      question: "Explain the difference between var, let, and const in JavaScript.",
      timeLimit: TIME_LIMITS[QUESTION_TYPES.EASY],
      expectedKeywords: ["scope", "hoisting", "block", "function", "immutable"]
    },
    // Medium questions
    {
      id: 3,
      type: QUESTION_TYPES.MEDIUM,
      question: "How would you implement state management in a React application? Compare different approaches.",
      timeLimit: TIME_LIMITS[QUESTION_TYPES.MEDIUM],
      expectedKeywords: ["redux", "context", "hooks", "usestate", "props drilling"]
    },
    {
      id: 4,
      type: QUESTION_TYPES.MEDIUM,
      question: "Explain how you would optimize a Node.js application for better performance.",
      timeLimit: TIME_LIMITS[QUESTION_TYPES.MEDIUM],
      expectedKeywords: ["caching", "clustering", "async", "database", "middleware"]
    },
    // Hard questions
    {
      id: 5,
      type: QUESTION_TYPES.HARD,
      question: "Design a scalable system architecture for a social media platform. Explain your choices for database, caching, and load balancing.",
      timeLimit: TIME_LIMITS[QUESTION_TYPES.HARD],
      expectedKeywords: ["microservices", "database", "redis", "load balancer", "cdn", "scaling"]
    },
    {
      id: 6,
      type: QUESTION_TYPES.HARD,
      question: "Implement a real-time chat system using WebSockets. How would you handle connection management, message ordering, and scalability?",
      timeLimit: TIME_LIMITS[QUESTION_TYPES.HARD],
      expectedKeywords: ["websocket", "socket.io", "real-time", "message queue", "scaling", "connection"]
    }
  ]

  return questions
}

export const evaluateAnswer = (question, answer) => {
  // This is a mock function. In a real app, you'd call an AI service
  const answerLower = answer.toLowerCase()
  const keywords = question.expectedKeywords || []

  let keywordMatches = 0
  keywords.forEach(keyword => {
    if (answerLower.includes(keyword.toLowerCase())) {
      keywordMatches++
    }
  })

  const keywordScore = (keywordMatches / keywords.length) * 100
  const lengthScore = Math.min(answer.length / 100, 1) * 100

  const finalScore = Math.round((keywordScore * 0.7 + lengthScore * 0.3))

  return {
    score: Math.min(finalScore, 100),
    feedback: generateFeedback(keywordMatches, keywords.length, answer.length)
  }
}

const generateFeedback = (keywordMatches, totalKeywords, answerLength) => {
  if (keywordMatches === totalKeywords && answerLength > 50) {
    return "Excellent answer! You covered all key points comprehensively."
  } else if (keywordMatches >= totalKeywords * 0.7 && answerLength > 30) {
    return "Good answer! You covered most important points."
  } else if (keywordMatches >= totalKeywords * 0.4) {
    return "Decent answer, but could include more technical details."
  } else {
    return "Answer needs improvement. Try to include more relevant technical concepts."
  }
}

export const calculateFinalScore = (evaluations) => {
  if (evaluations.length === 0) return 0

  const totalScore = evaluations.reduce((sum, eval) => sum + eval.score, 0)
  return Math.round(totalScore / evaluations.length)
}

export const generateSummary = (candidateInfo, evaluations, finalScore) => {
  // This is a mock function. In a real app, you'd call an AI service
  const { name } = candidateInfo

  let performance = "average"
  if (finalScore >= 80) performance = "excellent"
  else if (finalScore >= 60) performance = "good"
  else if (finalScore < 40) performance = "needs improvement"

  const strongAreas = evaluations
    .filter(eval => eval.score >= 70)
    .map(eval => eval.questionType)
    .join(", ")

  const improvementAreas = evaluations
    .filter(eval => eval.score < 50)
    .map(eval => eval.questionType)
    .join(", ")

  return `${name} demonstrated ${performance} performance in the technical interview with a score of ${finalScore}/100. ${
    strongAreas ? `Strong areas include: ${strongAreas}. ` : ""
  }${
    improvementAreas ? `Areas for improvement: ${improvementAreas}.` : ""
  }`
}