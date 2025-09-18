import React, { useState, useEffect } from 'react'
import { 
  Steps, 
  Form, 
  Button, 
  Input, 
  Select, 
  Slider, 
  Checkbox, 
  InputNumber, 
  Radio, 
  Upload, 
  Typography, 
  Card,
  Space,
  Alert,
  Progress,
  Row,
  Col
} from 'antd'
import { 
  UploadOutlined, 
  ArrowLeftOutlined, 
  ArrowRightOutlined, 
  RocketOutlined,
  UserOutlined,
  BookOutlined,
  TargetOutlined,
  DollarOutlined,
  EnvironmentOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { usePlans } from '../contexts/PlanContext'
import { useAuth } from '../contexts/AuthContext'
import { suggestCareer } from '../services/api'
import Spinner from '../components/Spinner'
import SkillChip from '../components/SkillChip'

const { Title, Text } = Typography
const { TextArea } = Input
const { Option } = Select

const Questionnaire = () => {
  const [form] = Form.useForm()
  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const { saveQuestionnaire, saveSuggestions } = usePlans()
  const { user } = useAuth()

  // Predefined options for various fields
  const subjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
    'English', 'History', 'Geography', 'Economics', 'Psychology',
    'Art', 'Music', 'Philosophy', 'Statistics', 'Engineering'
  ]

  const commonSkills = [
    'HTML', 'CSS', 'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js',
    'SQL', 'Git', 'Figma', 'Photoshop', 'Excel', 'PowerPoint', 'Writing',
    'Public Speaking', 'Leadership', 'Project Management', 'Data Analysis',
    'Problem Solving', 'Communication', 'Teamwork', 'Critical Thinking'
  ]

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Entertainment',
    'Manufacturing', 'Retail', 'Consulting', 'Non-profit', 'Government',
    'Startups', 'Media', 'Gaming', 'Automotive', 'Aerospace'
  ]

  const steps = [
    {
      title: 'Personal Info',
      icon: <UserOutlined />,
      description: 'Tell us about yourself'
    },
    {
      title: 'Education & Skills',
      icon: <BookOutlined />,
      description: 'Your academic background'
    },
    {
      title: 'Goals & Preferences',
      icon: <TargetOutlined />,
      description: 'What you want to achieve'
    },
    {
      title: 'Resources & Timeline',
      icon: <DollarOutlined />,
      description: 'Budget and time constraints'
    },
    {
      title: 'Location & Role',
      icon: <EnvironmentOutlined />,
      description: 'Work preferences'
    }
  ]

  // Handle file upload for resume
  const handleResumeUpload = (file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target.result
      form.setFieldsValue({ resumeText: text.substring(0, 5000) }) // Limit to 5000 chars
    }
    reader.readAsText(file)
    return false // Prevent upload
  }

  const nextStep = async () => {
    try {
      await form.validateFields()
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1)
      }
    } catch (error) {
      console.log('Validation failed:', error)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    try {
      setSubmitting(true)
      const values = await form.validateFields()
      
      // Format the questionnaire data according to API contract
      const questionnaireData = {
        studentLevel: values.studentLevel,
        education: values.education,
        topSubjects: values.topSubjects || [],
        codingPref: values.codingPref || 0,
        knownSkills: values.knownSkills || [],
        hoursPerWeek: values.hoursPerWeek || 10,
        budgetPerMonth: values.budgetPerMonth || 0,
        goalTimeline: values.goalTimeline || 6,
        locationPref: values.locationPref || '',
        industries: values.industries || [],
        githubOrPortfolio: values.githubOrPortfolio || '',
        certificationsDesired: values.certificationsDesired || false,
        constraints: values.constraints || '',
        roleSeeking: values.roleSeeking || 'internship',
        riskAppetite: values.riskAppetite || 'balanced',
        resumeText: values.resumeText || ''
      }

      console.log('Submitting questionnaire:', questionnaireData)

      // Save questionnaire data
      saveQuestionnaire(questionnaireData)

      // Call AI suggestion API
      const response = await suggestCareer(questionnaireData, user?.uid)
      
      if (response.success) {
        // Save suggestions
        saveSuggestions(response.data)
        
        // Navigate to results
        navigate('/results')
      } else {
        throw new Error(response.error || 'Failed to get suggestions')
      }
    } catch (error) {
      console.error('Error submitting questionnaire:', error)
      // For demo purposes, still navigate to results with mock data
      navigate('/results')
    } finally {
      setSubmitting(false)
    }
  }

  // Step content components
  const StepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Space direction="vertical" size="large" className="w-full">
            <Form.Item
              name="studentLevel"
              label={<span className="text-white text-lg">What's your current education level?</span>}
              rules={[{ required: true, message: 'Please select your education level' }]}
            >
              <Radio.Group size="large" className="w-full">
                <Space direction="vertical" className="w-full">
                  <Radio value="9-10" className="text-white p-4 border border-white/20 rounded-lg w-full hover:border-google-blue">
                    <div className="ml-2">
                      <div className="font-medium">Grades 9-10</div>
                      <div className="text-white/60 text-sm">High School (Early)</div>
                    </div>
                  </Radio>
                  <Radio value="11-12" className="text-white p-4 border border-white/20 rounded-lg w-full hover:border-google-blue">
                    <div className="ml-2">
                      <div className="font-medium">Grades 11-12</div>
                      <div className="text-white/60 text-sm">High School (Senior)</div>
                    </div>
                  </Radio>
                  <Radio value="college" className="text-white p-4 border border-white/20 rounded-lg w-full hover:border-google-blue">
                    <div className="ml-2">
                      <div className="font-medium">College/University</div>
                      <div className="text-white/60 text-sm">Undergraduate or Graduate</div>
                    </div>
                  </Radio>
                </Space>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="education"
              label={<span className="text-white">Describe your current education</span>}
              rules={[{ required: true, message: 'Please describe your education' }]}
            >
              <Input
                placeholder="e.g., 12th grade science stream, 3rd year Computer Science"
                size="large"
              />
            </Form.Item>
          </Space>
        )

      case 1:
        return (
          <Space direction="vertical" size="large" className="w-full">
            <Form.Item
              name="topSubjects"
              label={<span className="text-white text-lg">What are your top subjects/interests?</span>}
            >
              <Select
                mode="multiple"
                placeholder="Select your favorite subjects"
                size="large"
                maxTagCount={5}
                showSearch
                filterOption={(input, option) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                }
              >
                {subjects.map(subject => (
                  <Option key={subject} value={subject}>{subject}</Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="codingPref"
              label={<span className="text-white">How interested are you in programming/coding? (0-10)</span>}
            >
              <Slider
                min={0}
                max={10}
                marks={{
                  0: '0 (Not interested)',
                  5: '5 (Moderate)',
                  10: '10 (Very interested)'
                }}
                tooltipVisible
                className="mb-8"
              />
            </Form.Item>

            <Form.Item
              name="knownSkills"
              label={<span className="text-white">What skills do you already have?</span>}
            >
              <Checkbox.Group className="w-full">
                <Row gutter={[16, 16]}>
                  {commonSkills.map(skill => (
                    <Col key={skill} xs={12} sm={8} md={6}>
                      <Checkbox value={skill} className="text-white">
                        {skill}
                      </Checkbox>
                    </Col>
                  ))}
                </Row>
              </Checkbox.Group>
            </Form.Item>

            <Form.Item
              name="additionalSkills"
              label={<span className="text-white">Any other skills not listed above?</span>}
            >
              <TextArea
                placeholder="List any additional skills, separated by commas"
                rows={3}
              />
            </Form.Item>
          </Space>
        )

      case 2:
        return (
          <Space direction="vertical" size="large" className="w-full">
            <Form.Item
              name="goalTimeline"
              label={<span className="text-white text-lg">When do you want to achieve your career goal?</span>}
              rules={[{ required: true, message: 'Please select a timeline' }]}
            >
              <Radio.Group size="large">
                <Space direction="vertical" className="w-full">
                  <Radio value={3} className="text-white">3 months (Fast track)</Radio>
                  <Radio value={6} className="text-white">6 months (Balanced)</Radio>
                  <Radio value={12} className="text-white">12 months (Comprehensive)</Radio>
                </Space>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="roleSeeking"
              label={<span className="text-white">What type of role are you seeking?</span>}
              rules={[{ required: true, message: 'Please select a role type' }]}
            >
              <Radio.Group size="large">
                <Space direction="vertical">
                  <Radio value="internship" className="text-white">Internship</Radio>
                  <Radio value="full-time" className="text-white">Full-time Job</Radio>
                  <Radio value="freelance" className="text-white">Freelance/Contract</Radio>
                </Space>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="riskAppetite"
              label={<span className="text-white">What's your risk appetite for career choices?</span>}
            >
              <Radio.Group size="large">
                <Space direction="vertical">
                  <Radio value="startup" className="text-white">High risk, high reward (Startups)</Radio>
                  <Radio value="balanced" className="text-white">Balanced approach</Radio>
                  <Radio value="corporate" className="text-white">Stable, established companies</Radio>
                </Space>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="industries"
              label={<span className="text-white">Which industries interest you?</span>}
            >
              <Select
                mode="multiple"
                placeholder="Select industries you're interested in"
                size="large"
                maxTagCount={5}
              >
                {industries.map(industry => (
                  <Option key={industry} value={industry}>{industry}</Option>
                ))}
              </Select>
            </Form.Item>
          </Space>
        )

      case 3:
        return (
          <Space direction="vertical" size="large" className="w-full">
            <Form.Item
              name="hoursPerWeek"
              label={<span className="text-white text-lg">How many hours per week can you dedicate to learning?</span>}
              rules={[{ required: true, message: 'Please specify hours per week' }]}
            >
              <InputNumber
                min={1}
                max={168}
                size="large"
                className="w-full"
                placeholder="e.g., 15"
                addonAfter="hours/week"
              />
            </Form.Item>

            <Form.Item
              name="budgetPerMonth"
              label={<span className="text-white">What's your monthly budget for learning resources?</span>}
              rules={[{ required: true, message: 'Please specify your budget' }]}
            >
              <InputNumber
                min={0}
                size="large"
                className="w-full"
                placeholder="e.g., 500"
                addonBefore="$"
                addonAfter="per month"
              />
            </Form.Item>

            <Form.Item
              name="certificationsDesired"
              label={<span className="text-white">Are you interested in obtaining professional certifications?</span>}
            >
              <Radio.Group size="large">
                <Space direction="vertical">
                  <Radio value={true} className="text-white">Yes, certifications are important to me</Radio>
                  <Radio value={false} className="text-white">No, I prefer practical experience</Radio>
                </Space>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="constraints"
              label={<span className="text-white">Any constraints or special considerations?</span>}
            >
              <TextArea
                placeholder="e.g., Cannot relocate, prefer remote work, have family commitments, etc."
                rows={4}
              />
            </Form.Item>
          </Space>
        )

      case 4:
        return (
          <Space direction="vertical" size="large" className="w-full">
            <Form.Item
              name="locationPref"
              label={<span className="text-white text-lg">What's your work location preference?</span>}
              rules={[{ required: true, message: 'Please specify location preference' }]}
            >
              <Input
                placeholder="e.g., Remote, New York, Hybrid, Anywhere"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="githubOrPortfolio"
              label={<span className="text-white">GitHub or Portfolio URL (optional)</span>}
            >
              <Input
                placeholder="https://github.com/yourusername or https://yourportfolio.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="resumeText"
              label={<span className="text-white">Resume/CV Content (optional)</span>}
            >
              <TextArea
                placeholder="Paste your resume content here or upload a file below"
                rows={6}
                maxLength={5000}
                showCount
              />
            </Form.Item>

            <Form.Item
              label={<span className="text-white">Or upload your resume</span>}
            >
              <Upload
                beforeUpload={handleResumeUpload}
                accept=".txt,.doc,.docx,.pdf"
                maxCount={1}
                showUploadList={false}
              >
                <Button icon={<UploadOutlined />} size="large">
                  Upload Resume (TXT format recommended)
                </Button>
              </Upload>
              <Text className="text-white/60 text-sm block mt-2">
                Only text content will be extracted. PDF/DOC parsing requires additional setup.
              </Text>
            </Form.Item>
          </Space>
        )

      default:
        return null
    }
  }

  if (submitting) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner tip="Analyzing your profile and generating career suggestions..." size="large" />
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <Title level={1} className="text-white mb-4">
            Career Discovery <span className="gradient-text">Questionnaire</span>
          </Title>
          <Text className="text-white/80 text-lg">
            Help us understand your background, goals, and preferences to provide personalized career recommendations.
          </Text>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <Progress
            percent={Math.round(((currentStep + 1) / steps.length) * 100)}
            showInfo={false}
            strokeColor="#1a73e8"
            trailColor="rgba(255, 255, 255, 0.1)"
            className="mb-4"
          />
          <div className="flex justify-between text-white/60 text-sm">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}% Complete</span>
          </div>
        </div>

        {/* Steps */}
        <Card className="glass-panel mb-8">
          <Steps
            current={currentStep}
            items={steps}
            className="mb-8"
            responsive={false}
          />
        </Card>

        {/* Form */}
        <Card className="glass-panel">
          <Form
            form={form}
            layout="vertical"
            size="large"
            onFinish={handleSubmit}
          >
            <div className="min-h-[400px]">
              <StepContent />
            </div>

            {/* Navigation */}
            <div className="flex justify-between pt-8 border-t border-white/20">
              <Button
                size="large"
                onClick={prevStep}
                disabled={currentStep === 0}
                icon={<ArrowLeftOutlined />}
                className="text-white border-white/30"
              >
                Previous
              </Button>

              {currentStep < steps.length - 1 ? (
                <Button
                  type="primary"
                  size="large"
                  onClick={nextStep}
                  className="neon-glow"
                >
                  Next
                  <ArrowRightOutlined />
                </Button>
              ) : (
                <Button
                  type="primary"
                  size="large"
                  loading={submitting}
                  onClick={handleSubmit}
                  icon={<RocketOutlined />}
                  className="neon-glow"
                >
                  Get My Career Recommendations
                </Button>
              )}
            </div>
          </Form>
        </Card>

        {/* Help section */}
        <Alert
          message="Need Help?"
          description="This questionnaire should take about 5-10 minutes to complete. All information is used to generate personalized recommendations and is stored securely."
          type="info"
          showIcon
          className="mt-6"
          style={{
            background: 'rgba(26, 115, 232, 0.1)',
            border: '1px solid rgba(26, 115, 232, 0.3)',
            color: '#ffffff'
          }}
        />
      </div>
    </div>
  )
}

export default Questionnaire