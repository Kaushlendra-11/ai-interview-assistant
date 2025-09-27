# AI-Powered Interview Assistant

A React application that serves as an AI-powered interview assistant with real-time evaluation and dashboard features.

## Features

### Interviewee Tab
- Upload resume (PDF/DOCX) with automatic parsing
- Missing field collection via chatbot
- Timed AI-generated questions with real-time evaluation
- Pause/resume functionality
- Progress tracking

### Interviewer Dashboard
- Candidate list ordered by score
- Search and filter functionality
- Detailed candidate profiles
- Chat history and AI summaries
- Interview analytics

### Technical Features
- Local data persistence
- Welcome back modal for interrupted sessions
- Redux state management
- Responsive design with Ant Design components

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. Navigate to the Interviewee tab
2. Upload your resume
3. Complete any missing information
4. Start the interview
5. Switch to Interviewer Dashboard to view results

## Technologies Used

- React 18
- Redux Toolkit with Redux Persist
- Ant Design
- Vite
- JavaScript/JSX

## Project Structure

```
src/
├── components/
│   ├── IntervieweeTab/
│   ├── InterviewerTab/
│   └── common/
├── store/
├── services/
├── utils/
└── styles/
```

## Notes

This is a demo application with mock AI services. For production use, replace the mock services with actual AI API integrations (OpenAI, etc.).
