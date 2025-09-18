import React from 'react'
import { Layout, Row, Col, Typography, Space } from 'antd'
import { GithubOutlined, TwitterOutlined, LinkedinOutlined, HeartFilled } from '@ant-design/icons'

const { Footer: AntFooter } = Layout
const { Text, Link } = Typography

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <AntFooter className="glass-panel border-t border-white/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <Row gutter={[32, 16]} justify="space-between" align="middle">
          {/* Copyright */}
          <Col xs={24} md={12}>
            <Space direction="vertical" size={4}>
              <Text className="text-white/80">
                © {currentYear} Student Career & Skills Advisor
              </Text>
              <Text className="text-white/60 text-sm">
                Empowering students with personalized learning paths
              </Text>
            </Space>
          </Col>

          {/* Links */}
          <Col xs={24} md={6}>
            <Space direction="vertical" size={4}>
              <Text className="text-white/80 font-medium">Resources</Text>
              <div className="space-y-1">
                <div>
                  <Link 
                    href="#" 
                    className="text-white/60 hover:text-google-blue text-sm"
                  >
                    Documentation
                  </Link>
                </div>
                <div>
                  <Link 
                    href="#" 
                    className="text-white/60 hover:text-google-blue text-sm"
                  >
                    API Reference
                  </Link>
                </div>
                <div>
                  <Link 
                    href="#" 
                    className="text-white/60 hover:text-google-blue text-sm"
                  >
                    Support
                  </Link>
                </div>
              </div>
            </Space>
          </Col>

          {/* Social Links */}
          <Col xs={24} md={6}>
            <Space direction="vertical" size={4}>
              <Text className="text-white/80 font-medium">Connect</Text>
              <Space size={16}>
                <Link 
                  href="https://github.com" 
                  target="_blank"
                  className="text-white/60 hover:text-google-blue transition-colors"
                >
                  <GithubOutlined className="text-lg" />
                </Link>
                <Link 
                  href="https://twitter.com" 
                  target="_blank"
                  className="text-white/60 hover:text-google-blue transition-colors"
                >
                  <TwitterOutlined className="text-lg" />
                </Link>
                <Link 
                  href="https://linkedin.com" 
                  target="_blank"
                  className="text-white/60 hover:text-google-blue transition-colors"
                >
                  <LinkedinOutlined className="text-lg" />
                </Link>
              </Space>
            </Space>
          </Col>
        </Row>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-6 pt-4">
          <Row justify="center">
            <Col>
              <Space align="center" size={4}>
                <Text className="text-white/60 text-sm">
                  Made with
                </Text>
                <HeartFilled className="text-google-red" />
                <Text className="text-white/60 text-sm">
                  for student success
                </Text>
              </Space>
            </Col>
          </Row>
        </div>
      </div>
    </AntFooter>
  )
}

export default Footer