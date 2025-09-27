import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Row, Col } from 'antd'
import CandidateList from './CandidateList'
import CandidateDetails from './CandidateDetails'

const InterviewerTab = () => {
  const { candidates, selectedCandidate } = useSelector((state) => state.candidate)

  return (
    <div style={{ height: '80vh' }}>
      <Row gutter={16} style={{ height: '100%' }}>
        <Col xs={24} lg={selectedCandidate ? 8 : 24} style={{ height: '100%' }}>
          <CandidateList />
        </Col>
        {selectedCandidate && (
          <Col xs={24} lg={16} style={{ height: '100%' }}>
            <CandidateDetails />
          </Col>
        )}
      </Row>
    </div>
  )
}

export default InterviewerTab