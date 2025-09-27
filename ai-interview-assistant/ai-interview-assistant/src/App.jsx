import React, { useEffect } from 'react'
import { Layout, Tabs, Typography, theme } from 'antd'
import { useSelector, useDispatch } from 'react-redux'
import IntervieweeTab from './components/IntervieweeTab/IntervieweeTab'
import InterviewerTab from './components/InterviewerTab/InterviewerTab'
import WelcomeBackModal from './components/common/WelcomeBackModal'
import ErrorBoundary from './components/common/ErrorBoundary'
import { checkForUnfinishedSession } from './store/slices/interviewSlice'

const { Header, Content } = Layout
const { Title } = Typography

function App() {
  const dispatch = useDispatch()
  const { token } = theme.useToken()
  const { showWelcomeBack } = useSelector((state) => state.interview)

  useEffect(() => {
    dispatch(checkForUnfinishedSession())
  }, [dispatch])

  const tabItems = [
    {
      key: '1',
      label: 'Interviewee',
      children: (
        <ErrorBoundary>
          <IntervieweeTab />
        </ErrorBoundary>
      ),
    },
    {
      key: '2',
      label: 'Interviewer Dashboard',
      children: (
        <ErrorBoundary>
          <InterviewerTab />
        </ErrorBoundary>
      ),
    },
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        background: token.colorBgContainer,
        padding: '0 24px',
        borderBottom: `1px solid ${token.colorBorder}`
      }}>
        <Title level={3} style={{ margin: '16px 0', color: token.colorPrimary }}>
          AI-Powered Interview Assistant
        </Title>
      </Header>
      <Content style={{ padding: '24px' }}>
        <Tabs 
          defaultActiveKey="1" 
          items={tabItems}
          size="large"
          style={{ height: '100%' }}
        />
        <WelcomeBackModal visible={showWelcomeBack} />
      </Content>
    </Layout>
  )
}

export default App