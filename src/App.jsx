import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from 'antd'
import { AuthProvider } from './contexts/AuthContext'
import { PlanProvider } from './contexts/PlanContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Questionnaire from './pages/Questionnaire'
import Results from './pages/Results'
import Plans from './pages/Plans'
import PlanDetail from './pages/PlanDetail'

const { Content } = Layout

function App() {
  return (
    <AuthProvider>
      <PlanProvider>
        <Layout className="min-h-screen">
          <Header />
          <Content className="flex-1">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/questionnaire" element={<Questionnaire />} />
              <Route path="/results" element={<Results />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/plan/:planId" element={<PlanDetail />} />
            </Routes>
          </Content>
          <Footer />
        </Layout>
      </PlanProvider>
    </AuthProvider>
  )
}

export default App