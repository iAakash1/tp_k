import React, { useState } from 'react'
import { Card, Form, Input, Button, Typography, Alert, Space, Divider, Tabs } from 'antd'
import { UserOutlined, MailOutlined, LockOutlined, GoogleOutlined, GithubOutlined } from '@ant-design/icons'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import Spinner from '../components/Spinner'

const { Title, Text, Link } = Typography

const Auth = ({ onSuccess, isModal = false }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('signin')
  const { login, signup } = useAuth()
  const navigate = useNavigate()
  const [form] = Form.useForm()

  const handleSubmit = async (values) => {
    setLoading(true)
    setError('')

    try {
      let result
      if (activeTab === 'signin') {
        result = await login(values.email, values.password)
      } else {
        result = await signup(values.email, values.password, values.displayName)
      }

      if (result.success) {
        if (onSuccess) {
          onSuccess()
        } else {
          navigate('/questionnaire')
        }
      } else {
        setError(result.error || 'Authentication failed')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleSocialAuth = (provider) => {
    setError(`${provider} authentication will be available when Firebase is configured.`)
  }

  const signInForm = (
    <Form
      form={form}
      name="signin"
      onFinish={handleSubmit}
      layout="vertical"
      size="large"
      requiredMark={false}
    >
      <Form.Item
        name="email"
        label={<span className="text-white">Email</span>}
        rules={[
          { required: true, message: 'Please enter your email' },
          { type: 'email', message: 'Please enter a valid email' }
        ]}
      >
        <Input
          prefix={<MailOutlined className="text-white/60" />}
          placeholder="Enter your email"
          autoComplete="email"
        />
      </Form.Item>

      <Form.Item
        name="password"
        label={<span className="text-white">Password</span>}
        rules={[
          { required: true, message: 'Please enter your password' },
          { min: 6, message: 'Password must be at least 6 characters' }
        ]}
      >
        <Input.Password
          prefix={<LockOutlined className="text-white/60" />}
          placeholder="Enter your password"
          autoComplete="current-password"
        />
      </Form.Item>

      <Form.Item>
        <div className="flex justify-between items-center">
          <Link className="text-google-blue hover:text-blue-400">
            Forgot password?
          </Link>
        </div>
      </Form.Item>

      <Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          className="w-full h-12 neon-glow"
        >
          Sign In
        </Button>
      </Form.Item>
    </Form>
  )

  const signUpForm = (
    <Form
      form={form}
      name="signup"
      onFinish={handleSubmit}
      layout="vertical"
      size="large"
      requiredMark={false}
    >
      <Form.Item
        name="displayName"
        label={<span className="text-white">Full Name</span>}
        rules={[
          { required: true, message: 'Please enter your full name' },
          { min: 2, message: 'Name must be at least 2 characters' }
        ]}
      >
        <Input
          prefix={<UserOutlined className="text-white/60" />}
          placeholder="Enter your full name"
          autoComplete="name"
        />
      </Form.Item>

      <Form.Item
        name="email"
        label={<span className="text-white">Email</span>}
        rules={[
          { required: true, message: 'Please enter your email' },
          { type: 'email', message: 'Please enter a valid email' }
        ]}
      >
        <Input
          prefix={<MailOutlined className="text-white/60" />}
          placeholder="Enter your email"
          autoComplete="email"
        />
      </Form.Item>

      <Form.Item
        name="password"
        label={<span className="text-white">Password</span>}
        rules={[
          { required: true, message: 'Please enter your password' },
          { min: 6, message: 'Password must be at least 6 characters' }
        ]}
      >
        <Input.Password
          prefix={<LockOutlined className="text-white/60" />}
          placeholder="Create a password"
          autoComplete="new-password"
        />
      </Form.Item>

      <Form.Item
        name="confirmPassword"
        label={<span className="text-white">Confirm Password</span>}
        dependencies={['password']}
        rules={[
          { required: true, message: 'Please confirm your password' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('password') === value) {
                return Promise.resolve()
              }
              return Promise.reject(new Error('The passwords do not match'))
            },
          }),
        ]}
      >
        <Input.Password
          prefix={<LockOutlined className="text-white/60" />}
          placeholder="Confirm your password"
          autoComplete="new-password"
        />
      </Form.Item>

      <Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          className="w-full h-12 neon-glow"
        >
          Create Account
        </Button>
      </Form.Item>
    </Form>
  )

  const tabItems = [
    {
      key: 'signin',
      label: 'Sign In',
      children: signInForm
    },
    {
      key: 'signup',
      label: 'Sign Up',
      children: signUpForm
    }
  ]

  if (loading) {
    return <Spinner tip="Authenticating..." />
  }

  return (
    <div className={`${isModal ? '' : 'min-h-screen flex items-center justify-center py-12 px-4'}`}>
      <div className="w-full max-w-md">
        <Card className="glass-panel">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-google-blue to-neon-blue rounded-xl flex items-center justify-center mx-auto mb-4">
              <UserOutlined className="text-white text-2xl" />
            </div>
            <Title level={2} className="text-white mb-2">
              {activeTab === 'signin' ? 'Welcome Back' : 'Create Account'}
            </Title>
            <Text className="text-white/80">
              {activeTab === 'signin' 
                ? 'Sign in to continue your career journey'
                : 'Start your personalized career discovery'
              }
            </Text>
          </div>

          {error && (
            <Alert
              message={error}
              type="error"
              showIcon
              className="mb-6"
              style={{
                background: 'rgba(234, 67, 53, 0.1)',
                border: '1px solid rgba(234, 67, 53, 0.3)',
                color: '#ffffff'
              }}
            />
          )}

          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            centered
            className="auth-tabs"
          />

          <Divider>
            <span className="text-white/60">Or continue with</span>
          </Divider>

          <Space direction="vertical" className="w-full" size="middle">
            <Button
              size="large"
              icon={<GoogleOutlined />}
              onClick={() => handleSocialAuth('Google')}
              className="w-full text-white border-white/30 hover:border-google-blue hover:text-google-blue"
            >
              Continue with Google
            </Button>
            
            <Button
              size="large"
              icon={<GithubOutlined />}
              onClick={() => handleSocialAuth('GitHub')}
              className="w-full text-white border-white/30 hover:border-white hover:text-white"
            >
              Continue with GitHub
            </Button>
          </Space>

          {/* Demo credentials notice */}
          <div className="mt-6 p-4 bg-google-blue/10 border border-google-blue/30 rounded-lg">
            <Text className="text-white/80 text-sm block text-center">
              <strong>Demo Mode:</strong> Use any email and password to try the app.
              Real authentication requires Firebase configuration.
            </Text>
          </div>

          {/* Firebase configuration notice */}
          <div className="mt-4 text-center">
            <Text className="text-white/60 text-xs">
              To enable real authentication, add your Firebase configuration to .env
            </Text>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Auth