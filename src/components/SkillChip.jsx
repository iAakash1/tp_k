import React from 'react'
import { Tag } from 'antd'
import { CheckCircleOutlined, BookOutlined, CodeOutlined, ToolOutlined } from '@ant-design/icons'

const SkillChip = ({ 
  skill, 
  type = 'default', 
  size = 'default',
  showIcon = true,
  onClick,
  closable = false,
  onClose,
  className = ''
}) => {
  // Determine icon based on skill type or content
  const getIcon = () => {
    if (!showIcon) return null
    
    switch (type) {
      case 'learned':
        return <CheckCircleOutlined />
      case 'programming':
        return <CodeOutlined />
      case 'tool':
        return <ToolOutlined />
      case 'course':
        return <BookOutlined />
      default:
        // Auto-detect based on skill name
        const skillLower = skill.toLowerCase()
        if (skillLower.includes('python') || skillLower.includes('javascript') || skillLower.includes('java')) {
          return <CodeOutlined />
        }
        if (skillLower.includes('aws') || skillLower.includes('docker') || skillLower.includes('figma')) {
          return <ToolOutlined />
        }
        return <BookOutlined />
    }
  }

  // Determine color based on type
  const getColor = () => {
    switch (type) {
      case 'learned':
        return '#34a853' // Google green
      case 'programming':
        return '#1a73e8' // Google blue
      case 'tool':
        return '#fbbc05' // Google yellow
      case 'course':
        return '#ea4335' // Google red
      case 'required':
        return 'orange'
      case 'optional':
        return 'cyan'
      default:
        return '#1a73e8' // Default to Google blue
    }
  }

  return (
    <Tag
      icon={getIcon()}
      color={getColor()}
      onClick={onClick}
      closable={closable}
      onClose={onClose}
      className={`
        cursor-pointer hover:scale-105 transition-transform duration-200
        border-0 shadow-sm backdrop-blur-sm
        ${size === 'large' ? 'px-4 py-2 text-base' : size === 'small' ? 'px-2 py-1 text-xs' : 'px-3 py-1 text-sm'}
        ${onClick ? 'hover:shadow-neon' : ''}
        ${className}
      `}
      style={{
        background: `linear-gradient(135deg, ${getColor()}20, ${getColor()}10)`,
        borderColor: `${getColor()}60`,
        color: '#ffffff',
        fontWeight: 500
      }}
    >
      {skill}
    </Tag>
  )
}

export default SkillChip