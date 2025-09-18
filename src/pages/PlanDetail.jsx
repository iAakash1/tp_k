import React, { useState, useEffect } from 'react'
import { 
  Card, 
  Typography, 
  Button, 
  Timeline, 
  Space, 
  Row, 
  Col, 
  Tag,
  Progress,
  Modal,
  Divider,
  List,
  Statistic,
  Alert,
  Tabs
} from 'antd'
import { 
  DownloadOutlined, 
  BookmarkOutlined, 
  UserOutlined, 
  CalendarOutlined,
  DollarOutlined,
  TrophyOutlined,
  QuestionCircleOutlined,
  FileTextOutlined,
  LinkOutlined,
  CheckCircleOutlined
} from '@ant-design/icons'
import { useParams, useNavigate } from 'react-router-dom'
import { usePlans } from '../contexts/PlanContext'
import { generateInterviewPrep } from '../services/api'
import ResourceCard from '../components/ResourceCard'
import Spinner from '../components/Spinner'

const { Title, Text, Paragraph } = Typography

const PlanDetail = () => {
  const { planId } = useParams()
  const navigate = useNavigate()
  const { currentPlan, getPlan, updatePlan } = usePlans()
  
  const [loading, setLoading] = useState(true)
  const [interviewPrepData, setInterviewPrepData] = useState(null)
  const [interviewModalVisible, setInterviewModalVisible] = useState(false)
  const [saveModalVisible, setSaveModalVisible] = useState(false)
  const [loadingInterview, setLoadingInterview] = useState(false)

  useEffect(() => {
    const loadPlan = async () => {
      if (!planId) {
        navigate('/plans')
        return
      }

      setLoading(true)
      try {
        const result = await getPlan(planId)
        if (!result.success) {
          console.error('Plan not found:', planId)
          navigate('/plans')
        }
      } catch (error) {
        console.error('Error loading plan:', error)
        navigate('/plans')
      } finally {
        setLoading(false)
      }
    }

    loadPlan()
  }, [planId, getPlan, navigate])

  const handleSavePlan = async () => {
    if (!currentPlan) return

    try {
      const result = await updatePlan(currentPlan.id, { 
        ...currentPlan,
        saved: true,
        updatedAt: new Date().toISOString()
      })
      
      if (result.success) {
        setSaveModalVisible(true)
      }
    } catch (error) {
      console.error('Error saving plan:', error)
    }
  }

  const handleExportPDF = () => {
    // For demo purposes, we'll use window.print()
    // In a real app, you would integrate html2pdf or jsPDF
    window.print()
  }

  const handleInterviewPrep = async () => {
    if (!currentPlan) return

    setLoadingInterview(true)
    try {
      const response = await generateInterviewPrep(currentPlan)
      
      if (response.success) {
        setInterviewPrepData(response.data)
        setInterviewModalVisible(true)
      }
    } catch (error) {
      console.error('Error generating interview prep:', error)
      // Show modal anyway with fallback data
      setInterviewModalVisible(true)
    } finally {
      setLoadingInterview(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch (error) {
      return 'Invalid date'
    }
  }

  const getMilestoneIcon = (month) => {
    // Different icons for different months
    const icons = {
      1: '🚀', 2: '📚', 3: '💻', 4: '🔧', 5: '🎯', 6: '🏆'
    }
    return icons[month] || '📋'
  }

  const getProgressColor = (week, totalWeeks) => {
    const progress = (week / totalWeeks) * 100
    if (progress < 25) return '#ea4335'
    if (progress < 50) return '#fbbc05'
    if (progress < 75) return '#1a73e8'
    return '#34a853'
  }

  if (loading) {
    return <Spinner tip="Loading your career plan..." />
  }

  if (!currentPlan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="glass-panel">
          <div className="text-center">
            <Title level={3} className="text-white">Plan Not Found</Title>
            <Text className="text-white/80 block mb-4">
              The career plan you're looking for doesn't exist or has been deleted.
            </Text>
            <Button type="primary" onClick={() => navigate('/plans')}>
              Back to Plans
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  const totalWeeks = currentPlan.totalWeeks || currentPlan.milestones?.length || 24
  const currentWeek = Math.floor((Date.now() - new Date(currentPlan.createdAt).getTime()) / (1000 * 60 * 60 * 24 * 7)) + 1
  const progressPercent = Math.min((currentWeek / totalWeeks) * 100, 100)

  const tabItems = [
    {
      key: 'timeline',
      label: 'Learning Timeline',
      children: (
        <div className="space-y-6">
          {/* Timeline Overview */}
          <Card className="glass-panel">
            <Row gutter={[24, 24]} align="middle">
              <Col xs={24} md={8}>
                <Statistic
                  title={<span className="text-white/80">Current Week</span>}
                  value={Math.min(currentWeek, totalWeeks)}
                  suffix={<span className="text-white/60">/ {totalWeeks}</span>}
                  valueStyle={{ color: '#1a73e8' }}
                />
              </Col>
              <Col xs={24} md={8}>
                <Statistic
                  title={<span className="text-white/80">Progress</span>}
                  value={Math.round(progressPercent)}
                  suffix={<span className="text-white/60">%</span>}
                  valueStyle={{ color: '#34a853' }}
                />
              </Col>
              <Col xs={24} md={8}>
                <Statistic
                  title={<span className="text-white/80">Est. Completion</span>}
                  value={new Date(Date.now() + (totalWeeks - currentWeek) * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  valueStyle={{ color: '#fbbc05', fontSize: '16px' }}
                />
              </Col>
            </Row>
            <Progress
              percent={progressPercent}
              strokeColor="#1a73e8"
              trailColor="rgba(255, 255, 255, 0.1)"
              className="mt-4"
            />
          </Card>

          {/* Milestones Timeline */}
          <Card className="glass-panel">
            <Title level={3} className="text-white mb-6">
              <CalendarOutlined className="mr-2" />
              Learning Milestones
            </Title>
            
            <Timeline
              mode="left"
              className="custom-timeline"
              items={currentPlan.milestones?.map((milestone, index) => ({
                key: index,
                color: getProgressColor(milestone.week, totalWeeks),
                dot: milestone.week <= currentWeek ? <CheckCircleOutlined /> : undefined,
                label: (
                  <div className="text-white/60">
                    Week {milestone.week} • Month {milestone.month}
                  </div>
                ),
                children: (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{getMilestoneIcon(milestone.month)}</span>
                      <Title level={5} className="text-white m-0">
                        {milestone.title}
                      </Title>
                      {milestone.week <= currentWeek && (
                        <Tag color="green" size="small">Completed</Tag>
                      )}
                      {milestone.week === currentWeek + 1 && (
                        <Tag color="blue" size="small">Current</Tag>
                      )}
                    </div>
                    
                    <Text className="text-white/80 block">
                      {milestone.description}
                    </Text>
                    
                    <div className="flex items-center space-x-4 text-sm text-white/60">
                      <span>⏱️ {milestone.hours} hours</span>
                      <span>📚 {milestone.resources?.length || 0} resources</span>
                    </div>

                    {milestone.resources && milestone.resources.length > 0 && (
                      <div className="mt-3">
                        <Text className="text-white/80 block mb-2">Resources:</Text>
                        <div className="grid gap-2">
                          {milestone.resources.map((resource, resIndex) => (
                            <ResourceCard
                              key={resIndex}
                              resource={resource}
                              compact={true}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })) || []}
            />
          </Card>
        </div>
      )
    },
    {
      key: 'resources',
      label: 'All Resources',
      children: (
        <div className="space-y-6">
          <Card className="glass-panel">
            <Title level={3} className="text-white mb-4">
              <BookmarkOutlined className="mr-2" />
              Learning Resources
            </Title>
            
            {currentPlan.milestones ? (
              <Row gutter={[24, 24]}>
                {currentPlan.milestones
                  .flatMap(milestone => milestone.resources || [])
                  .filter((resource, index, array) => 
                    array.findIndex(r => r.title === resource.title) === index
                  )
                  .map((resource, index) => (
                    <Col key={index} xs={24} md={12} lg={8}>
                      <ResourceCard resource={resource} />
                    </Col>
                  ))}
              </Row>
            ) : (
              <Alert
                message="No resources available"
                description="Resources will be populated when the plan is generated."
                type="info"
                showIcon
              />
            )}
          </Card>
        </div>
      )
    },
    {
      key: 'overview',
      label: 'Plan Overview',
      children: (
        <div className="space-y-6">
          {/* Plan Summary */}
          <Card className="glass-panel">
            <Title level={3} className="text-white mb-4">
              <TrophyOutlined className="mr-2" />
              Career Path: {currentPlan.selectedPath}
            </Title>
            
            <Row gutter={[24, 24]}>
              <Col xs={24} md={8}>
                <Statistic
                  title={<span className="text-white/80">Total Duration</span>}
                  value={totalWeeks}
                  suffix={<span className="text-white/60">weeks</span>}
                  valueStyle={{ color: '#1a73e8' }}
                />
              </Col>
              <Col xs={24} md={8}>
                <Statistic
                  title={<span className="text-white/80">Learning Track</span>}
                  value={currentPlan.track || 'Balanced'}
                  valueStyle={{ color: '#34a853', fontSize: '24px' }}
                />
              </Col>
              <Col xs={24} md={8}>
                <Statistic
                  title={<span className="text-white/80">Est. Hours</span>}
                  value={currentPlan.estimatedHours || totalWeeks * 10}
                  suffix={<span className="text-white/60">total</span>}
                  valueStyle={{ color: '#fbbc05' }}
                />
              </Col>
            </Row>
          </Card>

          {/* Cost Breakdown */}
          {currentPlan.costEstimate && (
            <Card className="glass-panel">
              <Title level={4} className="text-white mb-4">
                <DollarOutlined className="mr-2" />
                Cost Estimate
              </Title>
              
              <Row gutter={[16, 16]}>
                <Col xs={8}>
                  <div className="text-center p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <div className="text-green-400 text-xl font-bold">
                      ${currentPlan.costEstimate.low}
                    </div>
                    <div className="text-white/60 text-sm">Minimum</div>
                  </div>
                </Col>
                <Col xs={8}>
                  <div className="text-center p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                    <div className="text-blue-400 text-xl font-bold">
                      ${currentPlan.costEstimate.mid}
                    </div>
                    <div className="text-white/60 text-sm">Average</div>
                  </div>
                </Col>
                <Col xs={8}>
                  <div className="text-center p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                    <div className="text-orange-400 text-xl font-bold">
                      ${currentPlan.costEstimate.high}
                    </div>
                    <div className="text-white/60 text-sm">Premium</div>
                  </div>
                </Col>
              </Row>
            </Card>
          )}

          {/* Plan Metadata */}
          <Card className="glass-panel">
            <Title level={4} className="text-white mb-4">Plan Details</Title>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <Text className="text-white/80">Created:</Text>
                <Text className="text-white">{formatDate(currentPlan.createdAt)}</Text>
              </div>
              <div className="flex justify-between">
                <Text className="text-white/80">Last Updated:</Text>
                <Text className="text-white">{formatDate(currentPlan.updatedAt || currentPlan.createdAt)}</Text>
              </div>
              <div className="flex justify-between">
                <Text className="text-white/80">Plan ID:</Text>
                <Text className="text-white/60 font-mono text-sm">{currentPlan.planId || currentPlan.id}</Text>
              </div>
              <div className="flex justify-between">
                <Text className="text-white/80">Status:</Text>
                <Tag color={currentPlan.status === 'completed' ? 'green' : 'blue'}>
                  {currentPlan.status || 'Active'}
                </Tag>
              </div>
            </div>
          </Card>
        </div>
      )
    }
  ]

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 space-y-4 md:space-y-0">
          <div>
            <Title level={1} className="text-white mb-2">
              {currentPlan.selectedPath} <span className="gradient-text">Learning Plan</span>
            </Title>
            <Text className="text-white/80">
              Created on {formatDate(currentPlan.createdAt)} • {currentPlan.track || 'Balanced'} Track
            </Text>
          </div>
          
          <Space wrap>
            <Button
              icon={<QuestionCircleOutlined />}
              onClick={handleInterviewPrep}
              loading={loadingInterview}
              className="text-white border-white/30 hover:border-google-blue"
            >
              Interview Prep
            </Button>
            <Button
              icon={<BookmarkOutlined />}
              onClick={handleSavePlan}
              className="text-white border-white/30 hover:border-google-green"
            >
              Save Plan
            </Button>
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              onClick={handleExportPDF}
              className="neon-glow"
            >
              Export PDF
            </Button>
          </Space>
        </div>

        {/* Content Tabs */}
        <Tabs
          defaultActiveKey="timeline"
          items={tabItems}
          className="custom-tabs"
          size="large"
        />

        {/* Interview Prep Modal */}
        <Modal
          title={<span className="text-white">Interview Preparation</span>}
          open={interviewModalVisible}
          onCancel={() => setInterviewModalVisible(false)}
          footer={null}
          width={800}
          centered
        >
          {interviewPrepData ? (
            <div className="space-y-6">
              {/* Resume Bullets */}
              <div>
                <Title level={4} className="text-white">
                  <FileTextOutlined className="mr-2" />
                  Resume Bullet Points
                </Title>
                <List
                  size="small"
                  dataSource={interviewPrepData.resumeBullets || []}
                  renderItem={(bullet, index) => (
                    <List.Item key={index}>
                      <Text className="text-white/80">{bullet}</Text>
                    </List.Item>
                  )}
                />
              </div>

              {/* Interview Questions */}
              <div>
                <Title level={4} className="text-white">
                  <QuestionCircleOutlined className="mr-2" />
                  Practice Interview Questions
                </Title>
                <div className="space-y-4">
                  {interviewPrepData.interviewQuestions?.map((qa, index) => (
                    <Card key={index} className="bg-white/5 border-white/20">
                      <div className="space-y-2">
                        <Text className="text-white font-medium block">
                          Q{index + 1}: {qa.question}
                        </Text>
                        <Text className="text-white/80 block">
                          <strong>Suggested Answer:</strong> {qa.suggestedAnswer}
                        </Text>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Elevator Pitch */}
              {interviewPrepData.elevatorPitch && (
                <div>
                  <Title level={4} className="text-white">
                    <UserOutlined className="mr-2" />
                    Elevator Pitch
                  </Title>
                  <Card className="bg-white/5 border-white/20">
                    <Text className="text-white/80">
                      {interviewPrepData.elevatorPitch}
                    </Text>
                  </Card>
                </div>
              )}
            </div>
          ) : (
            <Spinner tip="Generating interview preparation content..." />
          )}
        </Modal>

        {/* Save Success Modal */}
        <Modal
          title={<span className="text-white">Plan Saved Successfully!</span>}
          open={saveModalVisible}
          onCancel={() => setSaveModalVisible(false)}
          footer={[
            <Button key="close" onClick={() => setSaveModalVisible(false)}>
              Close
            </Button>,
            <Button 
              key="plans" 
              type="primary" 
              onClick={() => navigate('/plans')}
            >
              View All Plans
            </Button>
          ]}
        >
          <div className="text-center space-y-4">
            <div className="text-6xl">🎉</div>
            <Text className="text-white/80 block">
              Your career plan has been saved and you can access it anytime from your dashboard.
            </Text>
          </div>
        </Modal>
      </div>
    </div>
  )
}

export default PlanDetail