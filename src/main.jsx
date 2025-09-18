import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider, theme } from 'antd'
import App from './App.jsx'
import './index.css'

// Ant Design theme configuration with Google colors and dark theme
const antdTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#1a73e8', // Google blue
    colorSuccess: '#34a853', // Google green
    colorWarning: '#fbbc05', // Google yellow
    colorError: '#ea4335', // Google red
    colorBgContainer: 'rgba(255, 255, 255, 0.08)',
    colorBgElevated: 'rgba(255, 255, 255, 0.12)',
    colorBorder: 'rgba(255, 255, 255, 0.2)',
    colorText: '#ffffff',
    colorTextSecondary: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    wireframe: false,
  },
  components: {
    Layout: {
      bodyBg: 'transparent',
      headerBg: 'rgba(15, 15, 35, 0.8)',
    },
    Card: {
      colorBgContainer: 'rgba(255, 255, 255, 0.08)',
    },
    Button: {
      colorPrimary: '#1a73e8',
      colorPrimaryHover: '#1557b8',
    },
    Form: {
      labelColor: '#ffffff',
    },
    Input: {
      colorBgContainer: 'rgba(255, 255, 255, 0.1)',
      colorBorder: 'rgba(255, 255, 255, 0.3)',
      colorText: '#ffffff',
    },
    Select: {
      colorBgContainer: 'rgba(255, 255, 255, 0.1)',
      colorBorder: 'rgba(255, 255, 255, 0.3)',
      colorText: '#ffffff',
    },
  },
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ConfigProvider theme={antdTheme}>
        <App />
      </ConfigProvider>
    </BrowserRouter>
  </React.StrictMode>,
)