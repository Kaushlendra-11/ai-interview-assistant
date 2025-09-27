import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  candidates: [],
  selectedCandidate: null,
  searchTerm: '',
  sortBy: 'score', // score, name, date
  sortOrder: 'desc' // desc, asc
}

const candidateSlice = createSlice({
  name: 'candidate',
  initialState,
  reducers: {
    addCandidate: (state, action) => {
      const candidate = {
        id: action.payload.sessionId,
        ...action.payload,
        createdAt: new Date().toISOString()
      }

      // Remove existing candidate with same ID if exists
      state.candidates = state.candidates.filter(c => c.id !== candidate.id)

      // Add new candidate
      state.candidates.push(candidate)
    },

    updateCandidate: (state, action) => {
      const { id, ...updates } = action.payload
      const candidateIndex = state.candidates.findIndex(c => c.id === id)
      if (candidateIndex !== -1) {
        state.candidates[candidateIndex] = { ...state.candidates[candidateIndex], ...updates }
      }
    },

    selectCandidate: (state, action) => {
      state.selectedCandidate = action.payload
    },

    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload
    },

    setSortOrder: (state, action) => {
      state.sortOrder = action.payload
    },

    deleteCandidate: (state, action) => {
      state.candidates = state.candidates.filter(c => c.id !== action.payload)
      if (state.selectedCandidate?.id === action.payload) {
        state.selectedCandidate = null
      }
    }
  }
})

export const {
  addCandidate,
  updateCandidate,
  selectCandidate,
  setSearchTerm,
  setSortBy,
  setSortOrder,
  deleteCandidate
} = candidateSlice.actions

export default candidateSlice.reducer