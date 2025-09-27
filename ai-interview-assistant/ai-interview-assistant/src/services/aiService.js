import axios from 'axios'
import { generateQuestionSet, evaluateAnswer, calculateFinalScore, generateSummary } from '../utils/helpers'

// Mock AI service - replace with actual AI API calls
class AIService {
  async generateQuestions(resumeContent, role = 'Full Stack Developer') {
    try {
      // In a real app, you'd call an AI service like OpenAI
      // For now, return mock questions
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(generateQuestionSet())
        }, 1000) // Simulate API delay
      })
    } catch (error) {
      console.error('Error generating questions:', error)
      // Fallback to mock questions
      return generateQuestionSet()
    }
  }

  async evaluateAnswer(question, answer) {
    try {
      // In a real app, you'd call an AI service for evaluation
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(evaluateAnswer(question, answer))
        }, 500) // Simulate API delay
      })
    } catch (error) {
      console.error('Error evaluating answer:', error)
      // Fallback evaluation
      return evaluateAnswer(question, answer)
    }
  }

  async generateFinalSummary(candidateInfo, questions, answers) {
    try {
      // Evaluate all answers first
      const evaluations = []

      for (let i = 0; i < answers.length; i++) {
        const evaluation = await this.evaluateAnswer(questions[i], answers[i].answer)
        evaluations.push({
          ...evaluation,
          questionType: questions[i].type,
          questionIndex: i
        })
      }

      const finalScore = calculateFinalScore(evaluations)
      const summary = generateSummary(candidateInfo, evaluations, finalScore)

      return {
        score: finalScore,
        summary,
        evaluations
      }
    } catch (error) {
      console.error('Error generating summary:', error)
      return {
        score: 0,
        summary: 'Error generating summary',
        evaluations: []
      }
    }
  }
}

export const aiService = new AIService()