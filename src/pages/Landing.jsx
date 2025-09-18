import React from 'react'
import { Button, Typography, Row, Col, Space, Card, Statistic } from 'antd'
import { 
  RocketOutlined, 
  UserOutlined, 
  BookOutlined, 
  TrophyOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const { Title, Paragraph } = Typography

const Landing = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/questionnaire')
    } else {
      navigate('/auth')
    }
  }

  const features = [
    {
      icon: <UserOutlined className="text-google-blue text-2xl" />,
      title: "Personalized Assessment",
      description: "Complete a comprehensive questionnaire tailored to your education level and career goals."
    },
    {
      icon: <RocketOutlined className="text-google-green text-2xl" />,
      title: "AI-Powered Suggestions",
      description: "Get intelligent career path recommendations based on your skills, interests, and market demand."
    },
    {
      icon: <BookOutlined className="text-google-yellow text-2xl" />,
      title: "Detailed Learning Plans",
      description: "Receive step-by-step learning roadmaps with resources, timelines, and cost estimates."
    },
    {
      icon: <TrophyOutlined className="text-google-red text-2xl" />,
      title: "Interview Preparation",
      description: "Access tailored interview questions, resume tips, and networking strategies for your chosen path."
    }
  ]

  const stats = [
    { title: "Career Paths", value: "50+", suffix: "Available" },
    { title: "Success Rate", value: "89", suffix: "%" },
    { title: "Learning Hours", value: "10-15", suffix: "per week" },
    { title: "Timeline", value: "3-12", suffix: "months" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-neon opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} lg={12}>
              <Space direction="vertical" size={24} className="w-full">
                <div>
                  <Title level={1} className="text-white text-5xl md:text-6xl font-bold leading-tight">
                    Your <span className="gradient-text">Personalized</span><br />
                    Career Journey<br />
                    Starts Here
                  </Title>
                  <Paragraph className="text-white/80 text-lg mt-6 max-w-md">
                    Discover your ideal career path with AI-powered recommendations, 
                    detailed learning plans, and expert guidance tailored to your unique profile.
                  </Paragraph>
                </div>

                <Space size={16} wrap>
                  <Button
                    type="primary"
                    size="large"
                    icon={<RocketOutlined />}
                    onClick={handleGetStarted}
                    className="h-12 px-8 text-lg neon-glow"
                  >
                    Get Started
                    <ArrowRightOutlined />
                  </Button>
                  
                  <Button
                    size="large"
                    onClick={() => navigate('/plans')}
                    className="h-12 px-8 text-lg text-white border-white/30 hover:border-google-blue hover:text-google-blue"
                  >
                    View Sample Plans
                  </Button>
                </Space>

                {/* Trust indicators */}
                <div className="pt-8">
                  <Space wrap>
                    <div className="flex items-center space-x-2">
                      <CheckCircleOutlined className="text-google-green" />
                      <span className="text-white/60">Free to start</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircleOutlined className="text-google-green" />
                      <span className="text-white/60">Personalized recommendations</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircleOutlined className="text-google-green" />
                      <span className="text-white/60">Expert-curated resources</span>
                    </div>
                  </Space>
                </div>
              </Space>
            </Col>

            <Col xs={24} lg={12}>
              <div className="relative">
                {/* Floating cards animation */}
                <div className="space-y-4">
                  <Card className="glass-panel transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-google-blue rounded-full flex items-center justify-center">
                        <UserOutlined className="text-white" />
                      </div>
                      <div>
                        <div className="text-white font-medium">Data Scientist</div>
                        <div className="text-white/60 text-sm">89% match</div>
                      </div>
                    </div>
                  </Card>
                  
                  <Card className="glass-panel transform -rotate-2 hover:rotate-0 transition-transform duration-500 ml-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-google-green rounded-full flex items-center justify-center">
                        <BookOutlined className="text-white" />
                      </div>
                      <div>
                        <div className="text-white font-medium">6-month plan ready</div>
                        <div className="text-white/60 text-sm">24 milestones</div>
                      </div>
                    </div>
                  </Card>
                  
                  <Card className="glass-panel transform rotate-1 hover:rotate-0 transition-transform duration-500">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-google-yellow rounded-full flex items-center justify-center">
                        <TrophyOutlined className="text-white" />
                      </div>
                      <div>
                        <div className="text-white font-medium">Interview prep included</div>
                        <div className="text-white/60 text-sm">15 practice questions</div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 border-y border-white/20">
        <div className="max-w-7xl mx-auto px-4">
          <Row gutter={[32, 32]} justify="center">
            {stats.map((stat, index) => (
              <Col key={index} xs={12} md={6}>
                <div className="text-center">
                  <Statistic
                    title={<span className="text-white/60">{stat.title}</span>}
                    value={stat.value}
                    suffix={<span className="text-white/80">{stat.suffix}</span>}
                    valueStyle={{ 
                      color: '#1a73e8', 
                      fontSize: '2rem',
                      fontWeight: 'bold'
                    }}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <Title level={2} className="text-white text-4xl font-bold">
              How It <span className="gradient-text">Works</span>
            </Title>
            <Paragraph className="text-white/80 text-lg mt-4 max-w-2xl mx-auto">
              Our AI-powered platform guides you through a personalized journey 
              from assessment to career success.
            </Paragraph>
          </div>

          <Row gutter={[32, 32]}>
            {features.map((feature, index) => (
              <Col key={index} xs={24} md={12} lg={6}>
                <Card 
                  className="glass-panel h-full hover:shadow-neon transition-all duration-300 transform hover:-translate-y-2"
                  bodyStyle={{ padding: '24px', height: '100%' }}
                >
                  <div className="flex flex-col h-full">
                    <div className="mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-white/10 to-white/5 rounded-xl flex items-center justify-center mb-4">
                        {feature.icon}
                      </div>
                      <Title level={4} className="text-white mb-3">
                        {feature.title}
                      </Title>
                    </div>
                    <Paragraph className="text-white/80 flex-1">
                      {feature.description}
                    </Paragraph>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-google-blue/20 to-neon-blue/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Title level={2} className="text-white text-4xl font-bold mb-6">
            Ready to Transform Your Career?
          </Title>
          <Paragraph className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students who have discovered their ideal career path 
            and built successful futures with our personalized guidance.
          </Paragraph>
          
          <Space size={16} wrap className="justify-center">
            <Button
              type="primary"
              size="large"
              icon={<RocketOutlined />}
              onClick={handleGetStarted}
              className="h-14 px-12 text-lg neon-glow"
            >
              Start Your Journey
              <ArrowRightOutlined />
            </Button>
          </Space>
        </div>
      </div>
    </div>
  )
}

export default Landing