import React, { useState } from 'react'
import { Layout, Button, Avatar, Dropdown, Menu, Modal } from 'antd'
import { UserOutlined, LogoutOutlined, BookOutlined, HomeOutlined } from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Auth from '../pages/Auth'

const { Header: AntHeader } = Layout

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, isAuthenticated, logout } = useAuth()
  const [authModalVisible, setAuthModalVisible] = useState(false)

  const handleSignIn = () => {
    setAuthModalVisible(true)
  }

  const handleSignOut = async () => {
    const result = await logout()
    if (result.success) {
      navigate('/')
    }
  }

  const handleLogoClick = () => {
    navigate('/')
  }

  const handlePlansClick = () => {
    navigate('/plans')
  }

  // User menu items
  const userMenuItems = [
    {
      key: 'plans',
      icon: <BookOutlined />,
      label: 'My Plans',
      onClick: handlePlansClick
    },
    {
      key: 'signout',
      icon: <LogoutOutlined />,
      label: 'Sign Out',
      onClick: handleSignOut
    }
  ]

  return (
    <>
      <AntHeader className="glass-panel border-b border-white/20 px-4 md:px-8 flex items-center justify-between sticky top-0 z-50">
        {/* Logo and App Name */}
        <div 
          className="flex items-center space-x-3 cursor-pointer"
          onClick={handleLogoClick}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-google-blue to-neon-blue rounded-lg flex items-center justify-center">
            <BookOutlined className="text-white text-lg" />
          </div>
          <div className="hidden md:block">
            <h1 className="text-xl font-bold gradient-text">
              Career Advisor
            </h1>
            <p className="text-xs text-white/60">
              Personalized Learning Paths
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Button
            type="text"
            icon={<HomeOutlined />}
            onClick={() => navigate('/')}
            className={`text-white hover:text-google-blue ${
              location.pathname === '/' ? 'text-google-blue' : ''
            }`}
          >
            Home
          </Button>
          
          {isAuthenticated && (
            <Button
              type="text"
              icon={<BookOutlined />}
              onClick={handlePlansClick}
              className={`text-white hover:text-google-blue ${
                location.pathname === '/plans' ? 'text-google-blue' : ''
              }`}
            >
              My Plans
            </Button>
          )}
        </div>

        {/* Auth Section */}
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              trigger={['click']}
            >
              <div className="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-white/10 transition-colors">
                <Avatar 
                  icon={<UserOutlined />} 
                  className="bg-google-blue"
                />
                <span className="hidden md:block text-white text-sm">
                  {user?.displayName || user?.email?.split('@')[0] || 'User'}
                </span>
              </div>
            </Dropdown>
          ) : (
            <Button
              type="primary"
              size="large"
              onClick={handleSignIn}
              className="neon-glow"
            >
              Sign In
            </Button>
          )}
        </div>
      </AntHeader>

      {/* Auth Modal */}
      <Modal
        title={null}
        open={authModalVisible}
        onCancel={() => setAuthModalVisible(false)}
        footer={null}
        width={500}
        centered
        destroyOnClose
      >
        <Auth 
          onSuccess={() => setAuthModalVisible(false)}
          isModal={true}
        />
      </Modal>
    </>
  )
}

export default Header