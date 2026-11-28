import React, { useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import {
  DesktopOutlined,
  FileOutlined,
  PieChartOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Breadcrumb, Layout, Menu, theme } from 'antd'
import Overview from './pages/Overview'
import DetailedView from './pages/DetailedView'
import NavigationBar from './NavigationBar'
const { Header, Content, Footer, Sider } = Layout
function getItem(label, key, icon, children) {
  return {
    key,
    icon,
    children,
    label,
  }
}

const App = () => {
  const [collapsed, setCollapsed] = useState(false)
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()
  const currentYear = new Date().getFullYear()
  const [viewPage, setViewPage] = useState('/')
  const handleClick = (viewPage) => {
    console.log('viewPage', viewPage)
    setViewPage(viewPage)
  }

  const items = [
    getItem('Browser Inspector', '4', <></>),
    getItem(<Link to={viewPage}>Overview</Link>, '1', ''),
    getItem(<Link to={viewPage}>Browser & Device</Link>, '2', ''),
    getItem(<Link to={viewPage}>Screen Display</Link>, '3', ''),
  ]

  return (
    <Layout
      style={{
        minHeight: '100vh',
      }}
    >
      <Layout
        style={{
          backgroundImage: 'linear-gradient(to top, #e6e9f0 0%, #eef1f5 100%)',
        }}
      >
        {/* <Header style={{ padding: 0, background: colorBgContainer }} /> */}
        {/* <NavigationBar /> */}
        <Content
          style={{
            margin: '0 16px',
          }}
        >
          <Routes>
            <Route
              path='/'
              element={<Overview onCardClicked={handleClick} />}
            />
            <Route path='/details/:id' element={<DetailedView />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  )
}
export default App
