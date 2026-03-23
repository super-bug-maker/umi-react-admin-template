import { useSafeState } from 'ahooks';
import { Layout } from 'antd';
import React from 'react';
import { Outlet, useLocation } from 'umi';
import logo from '@/assets/image/苹果LOGO.svg';
import RightContent from './components/RightContent';
import SiderMenu from './components/SiderMenu';

const { Header, Content } = Layout;

export default function BasicLayout() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useSafeState(false);

  if (location.pathname === '/login') {
    return <Outlet />;
  }

  return (
    <Layout className="min-h-screen">
      <Header className="fixed top-0 left-0 z-[1000] w-full flex items-center justify-between px-6 bg-white shadow-[0_1px_4px_rgba(0,21,41,0.08)]">
        <div className="flex items-center mr-6 min-w-[176px]">
          <div className="flex items-center mr-2 text-2xl text-[#ff5218]">
            <img src={logo} alt="logo" className="w-6 h-6" />
          </div>
          <h1 className="m-0 text-black/88 font-semibold text-lg whitespace-nowrap">Apple Template</h1>
        </div>
        <RightContent />
      </Header>
      <Layout>
        <SiderMenu showLabelInCollapsed={true} collapsed={collapsed} setCollapsed={setCollapsed} />
        <Layout
          style={{
            marginLeft: collapsed ? 80 : 200,
            marginTop: 64,
            minHeight: '100vh',
            transition: 'all 0.2s',
          }}
        >
          <Content
            style={{
              padding: 12,
              margin: 0,
              minHeight: 280,
            }}
          >
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}
