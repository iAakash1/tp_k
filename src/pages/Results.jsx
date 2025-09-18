import React, { useState, useEffect } from 'react'
import { 
  Card, 
  Typography, 
  Progress, 
  Button, 
  Space, 
  Row, 
  Col, 
  Alert, 
  Tag,
  Divider,
  Modal,
  Select
} from 'antd'
import { 
  TrophyOutlined, 
  DollarOutlined, 
  ClockCircleOutlined, 
  RocketOutlined,
  ReloadOutlined,
  InfoCircleOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { usePlans } from '../contexts/PlanContext'
import { useAuth } from '../contexts/AuthContext'
import { generatePlan } from '../services/api'
import SkillChip from '../components/SkillChip'
import Spinner from '../components/Spinner'

const { Title, Text, Paragraph } = Typography
const { Option } = Select

const Results = () => {
  const [generating, setGenerating] = useState(false)
  const [selectedPath, setSelectedPath] = useState(null)
  const [trackModalVisible, setTrackModalVisible] = useState(false)
  const [selectedTrack, setSelectedTrack] = useState('Balanced')
  
  const navigate = useNavigate()
  const { questionnaire, suggestions, savePlan, setCurrentPlan } = usePlans()
  const { user } = useAuth()

  // Redirect if no suggestions available
  useEffect(() => {
    if (!suggestions || !questionnaire) {
      navigate('/questionnaire')
    }
  }, [suggestions, questionnaire, navigate])

  if (!suggestions || !questionnaire) {
    return <Spinner tip="Loading results..." />
  }

  const handleGeneratePlan = (path) => {
    setSelectedPath(path)
    setTrackModalVisible(true)
  }

  const handleConfirmPlan = async () => {
    if (!selectedPath) return

    setGenerating(true)
    setTrackModalVisible(false)

    try {
      const planRequest = {
        userId: user?.uid,
        selectedPath: selectedPath.name,
        context: {
          questionnaire: questionnaire,
          top_paths: suggestions.top_paths
        },
        preferences: {
          track: selectedTrack
        }
      }

      console.log('Generating plan for:', selectedPath.name)
      const response = await generatePlan(planRequest)

      if (response.success) {
        const planData = response.data
        
        // Save the plan
        const saveResult = await savePlan(planData, user?.uid)
        
        if (saveResult.success) {
          setCurrentPlan(planData)
          navigate(`/plan/${planData.planId}`)
        } else {
          throw new Error('Failed to save plan')
        }
      } else {
        throw new Error(response.error || 'Failed to generate plan')
      }
    } catch (error) {
      console.error('Error generating plan:', error)
      // For demo purposes, still navigate with mock data
      const mockPlan = {
        planId: `plan_${Date.now()}`,
        selectedPath: selectedPath.name,
        createdAt: new Date().toISOString(),
        track: selectedTrack
      }
      setCurrentPlan(mockPlan)
      navigate(`/plan/${mockPlan.planId}`)
    } finally {
      setGenerating(false)
    }
  }

  const handleRetakeQuestionnaire = () => {
    navigate('/questionnaire')
  }

  const getConfidenceColor = (confidence) => {
    switch (confidence) {
      case 'high': return '#34a853'
      case 'medium': return '#fbbc05'
      case 'moderate': return '#ea4335'
      default: return '#1a73e8'
    }
  }

  const getScoreColor = (score) => {
    if (score >= 85) return '#34a853'
    if (score >= 75) return '#1a73e8'
    if (score >= 65) return '#fbbc05'
    return '#ea4335'
  }

  const formatCost = (costRange) => {
    if (!costRange) return 'Cost not available'
    return `$${costRange.low} - $${costRange.high}/month`
  }

  if (generating) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner tip="Creating your personalized learning plan..." size="large" />
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <Title level={1} className="text-white mb-4">
            Your <span className="gradient-text">Career Recommendations</span>
          </Title>
          <Text className="text-white/80 text-lg">
            Based on your profile, here are the best career paths for you
          </Text>
        </div>

        {/* Confidence & Overview */}
        <Card className="glass-panel mb-8">
          <Row gutter={[24, 24]} align="middle">
            <Col xs={24} md={12}>
              <Space direction="vertical" size="middle">
                <div>
                  <Text className="text-white/60">Recommendation Confidence</Text>
                  <div className="flex items-center space-x-4 mt-2">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: getConfidenceColor(suggestions.confidence) }}
                    />
                    <Text className="text-white text-lg font-medium capitalize">
                      {suggestions.confidence}
                    </Text>
                  </div>
                </div>
                
                <div>
                  <Text className="text-white/60">Found {suggestions.top_paths?.length || 0} suitable paths</Text>
                </div>
              </Space>
            </Col>

            <Col xs={24} md={12}>
              <div className="text-right">
                <Button
                  icon={<ReloadOutlined />}
                  onClick={handleRetakeQuestionnaire}
                  className="text-white border-white/30 hover:border-google-blue"
                >
                  Retake Questionnaire
                </Button>
              </div>
            </Col>
          </Row>
        </Card>

        {/* Skill Gap Analysis */}
        {suggestions.skill_gap && (
          <Card className="glass-panel mb-8">
            <Title level={3} className="text-white mb-4">
              <InfoCircleOutlined className="mr-2" />
              Skill Gap Analysis
            </Title>
            
            <Row gutter={[24, 24]}>
              <Col xs={24} md={12}>
                <div>
                  <Text className="text-white/80 font-medium block mb-3">
                    Skills You Have
                  </Text>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.skill_gap.have?.length > 0 ? (
                      suggestions.skill_gap.have.map((skill, index) => (
                        <SkillChip 
                          key={index}
                          skill={skill}
                          type="learned"
                          size="small"
                        />
                      ))
                    ) : (
                      <Text className="text-white/60">No matching skills identified</Text>
                    )}
                  </div>
                </div>
              </Col>
              
              <Col xs={24} md={12}>
                <div>
                  <Text className="text-white/80 font-medium block mb-3">
                    Skills to Learn
                  </Text>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.skill_gap.need?.length > 0 ? (
                      suggestions.skill_gap.need.map((skill, index) => (
                        <SkillChip 
                          key={index}
                          skill={skill}
                          type="required"
                          size="small"
                        />
                      ))
                    ) : (
                      <Text className="text-white/60">You have all required skills!</Text>
                    )}
                  </div>
                </div>
              </Col>
            </Row>
          </Card>
        )}

        {/* Career Path Cards */}
        <Row gutter={[24, 24]} className="mb-8">
          {suggestions.top_paths?.map((path, index) => (
            <Col key={index} xs={24} lg={12}>
              <Card 
                className="glass-panel h-full hover:shadow-neon transition-all duration-300"
                actions={[
                  <Button
                    key="generate"
                    type="primary"
                    icon={<RocketOutlined />}
                    onClick={() => handleGeneratePlan(path)}
                    className="w-full neon-glow"
                    size="large"
                  >
                    Generate Learning Plan
                  </Button>
                ]}
              >
                <div className="space-y-4">
                  {/* Header with Score */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-8 bg-gradient-to-b from-google-blue to-neon-blue rounded" />
                      <Title level={3} className="text-white m-0">
                        {path.name}
                      </Title>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <Progress
                          type="circle"
                          percent={path.score}
                          width={50}
                          strokeColor={getScoreColor(path.score)}
                          trailColor="rgba(255, 255, 255, 0.1)"
                          format={percent => <span className="text-white text-xs">{percent}</span>}
                        />
                      </div>
                      <Text className="text-white/60 text-sm">Match Score</Text>
                    </div>
                  </div>

                  {/* Why This Path */}
                  <div>
                    <Text className="text-white/80 block">
                      {path.why}
                    </Text>
                  </div>

                  {/* Key Skills */}
                  <div>
                    <Text className="text-white/80 font-medium block mb-2">
                      Key Skills Required:
                    </Text>
                    <div className="flex flex-wrap gap-2">
                      {path.key_skills?.map((skill, skillIndex) => (
                        <SkillChip 
                          key={skillIndex}
                          skill={skill}
                          type="programming"
                          size="small"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Cost Estimate */}
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <DollarOutlined className="text-google-yellow" />
                      <Text className="text-white/80">Estimated Cost:</Text>
                    </div>
                    <Text className="text-white font-medium">
                      {formatCost(path.estimated_cost_range)}
                    </Text>
                  </div>

                  {/* Ranking Badge */}
                  {index === 0 && (
                    <div className="flex justify-center">
                      <Tag 
                        color="#34a853"
                        icon={<TrophyOutlined />}
                        className="px-3 py-1"
                      >
                        Top Recommendation
                      </Tag>
                    </div>
                  )}
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Next Steps */}
        {suggestions.next_steps && suggestions.next_steps.length > 0 && (
          <Card className="glass-panel">
            <Title level={3} className="text-white mb-4">
              <ClockCircleOutlined className="mr-2" />
              Recommended Next Steps
            </Title>
            
            <div className="space-y-3">
              {suggestions.next_steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-white/5 rounded-lg">
                  <div className="w-6 h-6 bg-google-blue rounded-full flex items-center justify-center text-white text-sm font-medium mt-1">
                    {index + 1}
                  </div>
                  <Text className="text-white/80 flex-1">
                    {step}
                  </Text>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Track Selection Modal */}
        <Modal
          title={<span className="text-white">Choose Your Learning Track</span>}
          open={trackModalVisible}
          onCancel={() => setTrackModalVisible(false)}
          footer={[
            <Button key="cancel" onClick={() => setTrackModalVisible(false)}>
              Cancel
            </Button>,
            <Button
              key="confirm"
              type="primary"
              onClick={handleConfirmPlan}
              className="neon-glow"
            >
              Generate Plan
            </Button>
          ]}
        >
          <div className="space-y-4">
            <Text className="text-white/80 block">
              Select the learning track that best fits your budget and time constraints:
            </Text>
            
            <Select
              value={selectedTrack}
              onChange={setSelectedTrack}
              size="large"
              className="w-full"
            >
              <Option value="Budget">
                <div>
                  <div className="font-medium">Budget Track</div>
                  <div className="text-sm text-gray-500">Focus on free resources, slower pace</div>
                </div>
              </Option>
              <Option value="Balanced">
                <div>
                  <div className="font-medium">Balanced Track (Recommended)</div>
                  <div className="text-sm text-gray-500">Mix of free and premium resources</div>
                </div>
              </Option>
              <Option value="Premium">
                <div>
                  <div className="font-medium">Premium Track</div>
                  <div className="text-sm text-gray-500">Best resources, faster completion</div>
                </div>
              </Option>
            </Select>

            {selectedPath && (
              <Alert
                message={`Generating plan for: ${selectedPath.name}`}
                type="info"
                showIcon
                style={{
                  background: 'rgba(26, 115, 232, 0.1)',
                  border: '1px solid rgba(26, 115, 232, 0.3)',
                  color: '#ffffff'
                }}
              />
            )}
          </div>
        </Modal>
      </div>
    </div>
  )
}

export default Results