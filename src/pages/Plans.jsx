import React, { useState, useEffect } from 'react'
import { 
  Card, 
  Typography, 
  Button, 
  Space, 
  Row, 
  Col, 
  Empty, 
  Tag,
  Progress,
  Dropdown,
  Menu,
  Modal,
  message
} from 'antd'
import { 
  PlusOutlined, 
  EyeOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  MoreOutlined,
  CalendarOutlined,
  TrophyOutlined,
  DollarOutlined,
  BookOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { usePlans } from '../contexts/PlanContext'
import { useAuth } from '../contexts/AuthContext'
import Spinner from '../components/Spinner'

const { Title, Text } = Typography

const Plans = () => {
  const [loading, setLoading] = useState(true)
  const [deleteModalVisible, setDeleteModalVisible] = useState(false)
  const [planToDelete, setPlanToDelete] = useState(null)
  
  const navigate = useNavigate()
  const { plans, loadUserPlans, deletePlan } = usePlans()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth')
      return
    }

    const loadPlans = async () => {
      setLoading(true)
      try {
        await loadUserPlans(user?.uid)
      } catch (error) {
        console.error('Error loading plans:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPlans()
  }, [isAuthenticated, user, loadUserPlans, navigate])

  const handleViewPlan = (planId) => {
    navigate(`/plan/${planId}`)
  }

  const handleCreateNew = () => {
    navigate('/questionnaire')
  }

  const handleDeletePlan = async () => {
    if (!planToDelete) return

    try {
      const result = await deletePlan(planToDelete.id)
      if (result.success) {
        message.success('Plan deleted successfully')
        setDeleteModalVisible(false)
        setPlanToDelete(null)
      } else {
        message.error('Failed to delete plan')
      }
    } catch (error) {
      console.error('Error deleting plan:', error)
      message.error('Failed to delete plan')
    }
  }

  const showDeleteModal = (plan) => {
    setPlanToDelete(plan)
    setDeleteModalVisible(true)
  }

  const getMenuItems = (plan) => [
    {
      key: 'view',
      icon: <EyeOutlined />,
      label: 'View Details',
      onClick: () => handleViewPlan(plan.id)
    },
    {
      key: 'edit',
      icon: <EditOutlined />,
      label: 'Edit Plan',
      onClick: () => handleViewPlan(plan.id) // For now, just view
    },
    {
      type: 'divider'
    },
    {
      key: 'delete',
      icon: <DeleteOutlined />,
      label: 'Delete Plan',
      danger: true,
      onClick: () => showDeleteModal(plan)
    }
  ]

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch (error) {
      return 'Invalid date'
    }
  }

  const calculateProgress = (plan) => {
    // Mock progress calculation based on creation date
    if (!plan.createdAt) return 0
    const daysOld = Math.floor((Date.now() - new Date(plan.createdAt).getTime()) / (1000 * 60 * 60 * 24))
    return Math.min(Math.max(daysOld * 5, 0), 100) // 5% per day for demo
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'green'
      case 'in-progress': return 'blue'
      case 'paused': return 'orange'
      case 'active': return 'cyan'
      default: return 'default'
    }
  }

  if (loading) {
    return <Spinner tip="Loading your career plans..." />
  }

  if (!plans || plans.length === 0) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <Title level={1} className="text-white mb-4">
              My <span className="gradient-text">Career Plans</span>
            </Title>
          </div>

          <div className="flex items-center justify-center min-h-[400px]">
            <Card className="glass-panel max-w-md w-full">
              <Empty
                image={<BookOutlined className="text-6xl text-white/40" />}
                imageStyle={{ height: 80 }}
                description={
                  <div className="space-y-4">
                    <Text className="text-white/80 text-lg block">
                      No career plans yet
                    </Text>
                    <Text className="text-white/60 block">
                      Start by taking our questionnaire to get personalized career recommendations and learning plans.
                    </Text>
                  </div>
                }
              >
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  size="large"
                  onClick={handleCreateNew}
                  className="neon-glow"
                >
                  Create Your First Plan
                </Button>
              </Empty>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Title level={1} className="text-white mb-2">
              My <span className="gradient-text">Career Plans</span>
            </Title>
            <Text className="text-white/80">
              Manage your learning journeys and track progress
            </Text>
          </div>
          
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={handleCreateNew}
            className="neon-glow"
          >
            Create New Plan
          </Button>
        </div>

        {/* Stats */}
        <Row gutter={[24, 24]} className="mb-8">
          <Col xs={24} sm={8}>
            <Card className="glass-panel text-center">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-google-blue">{plans.length}</div>
                <div className="text-white/80">Total Plans</div>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card className="glass-panel text-center">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-google-green">
                  {plans.filter(p => p.status === 'active').length}
                </div>
                <div className="text-white/80">Active Plans</div>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card className="glass-panel text-center">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-google-yellow">
                  {Math.round(plans.reduce((sum, p) => sum + calculateProgress(p), 0) / plans.length)}%
                </div>
                <div className="text-white/80">Avg Progress</div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Plans Grid */}
        <Row gutter={[24, 24]}>
          {plans.map((plan) => (
            <Col key={plan.id} xs={24} lg={12} xl={8}>
              <Card 
                className="glass-panel h-full hover:shadow-neon transition-all duration-300 cursor-pointer"
                actions={[
                  <Button
                    key="view"
                    type="primary"
                    icon={<EyeOutlined />}
                    onClick={() => handleViewPlan(plan.id)}
                    className="w-full"
                  >
                    View Plan
                  </Button>
                ]}
                extra={
                  <Dropdown
                    menu={{ items: getMenuItems(plan) }}
                    trigger={['click']}
                    placement="bottomRight"
                  >
                    <Button
                      type="text"
                      icon={<MoreOutlined />}
                      className="text-white/60 hover:text-white"
                    />
                  </Dropdown>
                }
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Title level={4} className="text-white m-0 truncate">
                        {plan.selectedPath || plan.title || 'Career Plan'}
                      </Title>
                      <Tag color={getStatusColor(plan.status)}>
                        {plan.status || 'active'}
                      </Tag>
                    </div>
                    <div className="flex items-center space-x-4 text-white/60 text-sm">
                      <div className="flex items-center space-x-1">
                        <CalendarOutlined />
                        <span>Created {formatDate(plan.createdAt)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <Text className="text-white/80">Progress</Text>
                      <Text className="text-white/80">{calculateProgress(plan)}%</Text>
                    </div>
                    <Progress
                      percent={calculateProgress(plan)}
                      showInfo={false}
                      strokeColor="#1a73e8"
                      trailColor="rgba(255, 255, 255, 0.1)"
                    />
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center justify-center space-x-1 text-google-blue mb-1">
                        <BookOutlined />
                        <span className="font-medium">{plan.milestones?.length || 24}</span>
                      </div>
                      <div className="text-white/60 text-xs">Milestones</div>
                    </div>
                    
                    <div className="text-center p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center justify-center space-x-1 text-google-green mb-1">
                        <TrophyOutlined />
                        <span className="font-medium">{plan.totalWeeks || 24}</span>
                      </div>
                      <div className="text-white/60 text-xs">Weeks</div>
                    </div>
                  </div>

                  {/* Cost */}
                  {plan.costEstimate && (
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <DollarOutlined className="text-google-yellow" />
                        <Text className="text-white/80">Budget:</Text>
                      </div>
                      <Text className="text-white font-medium">
                        ${plan.costEstimate.low} - ${plan.costEstimate.high}
                      </Text>
                    </div>
                  )}

                  {/* Track */}
                  {plan.track && (
                    <div className="text-center">
                      <Tag 
                        color={
                          plan.track === 'Premium' ? 'gold' :
                          plan.track === 'Budget' ? 'green' : 'blue'
                        }
                      >
                        {plan.track} Track
                      </Tag>
                    </div>
                  )}
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Delete Modal */}
        <Modal
          title={<span className="text-white">Delete Career Plan</span>}
          open={deleteModalVisible}
          onOk={handleDeletePlan}
          onCancel={() => setDeleteModalVisible(false)}
          okText="Delete"
          okButtonProps={{ danger: true }}
          cancelText="Cancel"
        >
          <div className="space-y-4">
            <Text className="text-white/80 block">
              Are you sure you want to delete this career plan? This action cannot be undone.
            </Text>
            
            {planToDelete && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <Text className="text-white font-medium block">
                  {planToDelete.selectedPath || 'Career Plan'}
                </Text>
                <Text className="text-white/60 text-sm">
                  Created on {formatDate(planToDelete.createdAt)}
                </Text>
              </div>
            )}
          </div>
        </Modal>
      </div>
    </div>
  )
}

export default Plans