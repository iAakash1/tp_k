import React from 'react'
import { Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'

const Spinner = ({ 
  size = 'large', 
  tip = 'Loading...', 
  overlay = false,
  children,
  spinning = true 
}) => {
  const antIcon = (
    <LoadingOutlined 
      style={{ 
        fontSize: size === 'small' ? 16 : size === 'large' ? 32 : 24,
        color: '#1a73e8' 
      }} 
      spin 
    />
  )

  if (overlay) {
    return (
      <Spin 
        spinning={spinning}
        indicator={antIcon}
        tip={<span className="text-white/80">{tip}</span>}
        size={size}
      >
        <div className={spinning ? 'opacity-50' : ''}>
          {children}
        </div>
      </Spin>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      <Spin 
        indicator={antIcon}
        size={size}
      />
      {tip && (
        <p className="text-white/80 text-center">{tip}</p>
      )}
    </div>
  )
}

export default Spinner