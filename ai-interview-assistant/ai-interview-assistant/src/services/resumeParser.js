import { extractFieldsFromText } from '../utils/helpers'

export class ResumeParser {
  async parseFile(file) {
    try {
      if (file.type === 'application/pdf') {
        return await this.parsePDF(file)
      } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        return await this.parseDocx(file)
      } else {
        throw new Error('Unsupported file type')
      }
    } catch (error) {
      console.error('Error parsing resume:', error)
      throw error
    }
  }

  async parsePDF(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = async (e) => {
        try {
          const text = await this.simulatePDFExtraction(file.name)
          const fields = extractFieldsFromText(text)
          resolve({
            text,
            fields,
            fileName: file.name
          })
        } catch (error) {
          reject(error)
        }
      }

      reader.onerror = () => reject(new Error('Failed to read PDF file'))
      reader.readAsArrayBuffer(file)
    })
  }

  async parseDocx(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = async (e) => {
        try {
          const text = await this.simulateDocxExtraction(file.name)
          const fields = extractFieldsFromText(text)
          resolve({
            text,
            fields,
            fileName: file.name
          })
        } catch (error) {
          reject(error)
        }
      }

      reader.onerror = () => reject(new Error('Failed to read DOCX file'))
      reader.readAsArrayBuffer(file)
    })
  }

  async simulatePDFExtraction(fileName) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`
JOHN SMITH
john.smith@email.com
+1-555-0123

EXPERIENCE
Software Developer at Tech Corp
- Developed React applications
- Built Node.js APIs
- Worked with MongoDB

EDUCATION  
Bachelor of Computer Science
University of Technology

SKILLS
JavaScript, React, Node.js, Python, SQL
        `)
      }, 1000)
    })
  }

  async simulateDocxExtraction(fileName) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`
JANE DOE
jane.doe@gmail.com
(555) 123-4567

PROFESSIONAL SUMMARY
Full-stack developer with 3+ years of experience

TECHNICAL SKILLS
React, Vue.js, Node.js, Express, MongoDB, PostgreSQL

WORK EXPERIENCE
Senior Developer - StartupCo (2022-Present)
- Lead frontend development using React
- Built REST APIs with Node.js
- Implemented CI/CD pipelines

Junior Developer - WebSolutions (2020-2022)
- Developed responsive web applications
- Worked with cross-functional teams
        `)
      }, 1000)
    })
  }
}

export const resumeParser = new ResumeParser()

export const validateResumeFile = (file) => {
  const maxSize = 5 * 1024 * 1024 // 5MB
  const allowedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]

  if (file.size > maxSize) {
    return { isValid: false, error: 'File size must be less than 5MB' }
  }

  if (!allowedTypes.includes(file.type)) {
    return { isValid: false, error: 'Only PDF and DOCX files are supported' }
  }

  return { isValid: true, error: null }
}