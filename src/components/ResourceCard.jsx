import React from 'react'
import { Card, Typography, Button, Tag, Space, Divider } from 'antd'
import { 
  LinkOutlined, 
  DollarOutlined, 
  BookOutlined, 
  PlayCircleOutlined,
  FileTextOutlined,
  VideoCameraOutlined,
  DownloadOutlined
} from '@ant-design/icons'

const { Text, Title } = Typography

const ResourceCard = ({ 
  resource, 
  onAccess,
  showProgress = false,
  progress = 0,
  compact = false 
}) => {
  const getResourceIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'course':
        return <PlayCircleOutlined className="text-google-blue" />
      case 'book':
        return <BookOutlined className="text-google-green" />
      case 'video':
        return <VideoCameraOutlined className="text-google-red" />
      case 'documentation':
        return <FileTextOutlined className="text-google-yellow" />
      case 'download':
        return <DownloadOutlined className="text-neon-blue" />
      default:
        return <LinkOutlined className="text-white/80" />
    }
  }

  const getResourceTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'course':
        return 'blue'
      case 'book':
        return 'green'
      case 'video':
        return 'red'
      case 'documentation':
        return 'orange'
      case 'free':
        return 'cyan'
      default:
        return 'default'
    }
  }

  const formatCost = (cost) => {
    if (cost === 0) return 'Free'
    return `$${cost}`
  }

  const handleAccess = () => {
    if (onAccess) {
      onAccess(resource)
    } else if (resource.url) {
      window.open(resource.url, '_blank', 'noopener,noreferrer')
    }
  }

  if (compact) {
    return (
      <div className="glass-panel p-3 hover:shadow-neon transition-all duration-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            {getResourceIcon(resource.type)}
            <div className="flex-1 min-w-0">
              <Text 
                className="text-white font-medium block truncate"
                title={resource.title}
              >
                {resource.title}
              </Text>
              <Space size={8} className="mt-1">
                <Tag 
                  color={getResourceTypeColor(resource.type)}
                  size="small"
                >
                  {resource.type || 'Resource'}
                </Tag>
                <Text className="text-white/60 text-xs">
                  {formatCost(resource.cost)}
                </Text>
              </Space>
            </div>
          </div>
          <Button
            type="primary"
            size="small"
            icon={<LinkOutlined />}
            onClick={handleAccess}
            className="ml-2"
          >
            Access
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Card
      className="glass-panel hover:shadow-neon transition-all duration-300 transform hover:scale-105"
      bodyStyle={{ padding: '20px' }}
      actions={[
        <Button
          key="access"
          type="primary"
          icon={<LinkOutlined />}
          onClick={handleAccess}
          className="w-full"
        >
          {resource.cost === 0 ? 'Access Free' : `Access - ${formatCost(resource.cost)}`}
        </Button>
      ]}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            {getResourceIcon(resource.type)}
            <div>
              <Title level={5} className="text-white m-0">
                {resource.title}
              </Title>
              <Text className="text-white/60">
                {resource.provider || 'External Resource'}
              </Text>
            </div>
          </div>
          <Tag 
            color={getResourceTypeColor(resource.type)}
            className="uppercase"
          >
            {resource.type || 'Resource'}
          </Tag>
        </div>

        {/* Description */}
        {resource.description && (
          <Text className="text-white/80 block">
            {resource.description}
          </Text>
        )}

        {/* Metadata */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Space>
              <DollarOutlined className="text-white/60" />
              <Text className="text-white/80">
                {formatCost(resource.cost)}
              </Text>
            </Space>
            {resource.duration && (
              <Text className="text-white/60">
                {resource.duration}
              </Text>
            )}
          </div>

          {resource.difficulty && (
            <div className="flex items-center justify-between">
              <Text className="text-white/60">Difficulty:</Text>
              <Tag 
                color={
                  resource.difficulty === 'beginner' ? 'green' :
                  resource.difficulty === 'intermediate' ? 'orange' : 'red'
                }
              >
                {resource.difficulty}
              </Tag>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        {showProgress && (
          <>
            <Divider className="border-white/20 my-3" />
            <div className="space-y-2">
              <div className="flex justify-between">
                <Text className="text-white/80">Progress</Text>
                <Text className="text-white/80">{progress}%</Text>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-google-blue h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </>
        )}

        {/* Tags */}
        {resource.tags && resource.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {resource.tags.map((tag, index) => (
              <Tag 
                key={index}
                size="small"
                className="bg-white/10 border-white/20 text-white/80"
              >
                {tag}
              </Tag>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}

export default ResourceCard