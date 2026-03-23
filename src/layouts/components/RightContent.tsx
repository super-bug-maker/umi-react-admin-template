import {
  BellOutlined,
  FileTextOutlined,
  FullscreenOutlined,
  GithubOutlined,
  LockOutlined,
  LogoutOutlined,
  QuestionCircleOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Avatar, Badge, Divider, Popover, Tag } from 'antd';
import React from 'react';
import { history } from 'umi';

export default function RightContent() {
  const handleLogout = () => {
    history.push('/login');
  };

  const content = (
    <div className="w-[280px]">
      <div className="flex items-center px-2">
        <Avatar
          size={48}
          src="https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png"
        />
        <div className="ml-3">
          <div className="font-medium text-base flex items-center gap-2">
            Vben <Tag color="green">Pro</Tag>
          </div>
          <div className="text-black/45 text-xs mt-1">ann.vben@gmail.com</div>
        </div>
      </div>
      <Divider style={{ margin: '12px 0' }} />
      <div className="flex items-center p-2 cursor-pointer rounded transition-all duration-300 text-black/88 hover:bg-black/[0.04] [&_.anticon]:mr-2 [&_.anticon]:text-base [&>span]:text-sm">
        <UserOutlined />
        <span>个人中心</span>
      </div>
      <div className="flex items-center p-2 cursor-pointer rounded transition-all duration-300 text-black/88 hover:bg-black/[0.04] [&_.anticon]:mr-2 [&_.anticon]:text-base [&>span]:text-sm">
        <FileTextOutlined />
        <span>文档</span>
      </div>
      <div className="flex items-center p-2 cursor-pointer rounded transition-all duration-300 text-black/88 hover:bg-black/[0.04] [&_.anticon]:mr-2 [&_.anticon]:text-base [&>span]:text-sm">
        <GithubOutlined />
        <span>GitHub</span>
      </div>
      <div className="flex items-center p-2 cursor-pointer rounded transition-all duration-300 text-black/88 hover:bg-black/[0.04] [&_.anticon]:mr-2 [&_.anticon]:text-base [&>span]:text-sm">
        <QuestionCircleOutlined />
        <span>问题 & 帮助</span>
      </div>
      <Divider style={{ margin: '12px 0' }} />
      <div className="flex items-center p-2 cursor-pointer rounded transition-all duration-300 text-black/88 hover:bg-black/[0.04] [&_.anticon]:mr-2 [&_.anticon]:text-base [&>span]:text-sm">
        <LockOutlined />
        <span style={{ flex: 1 }}>锁定屏幕</span>
        <span className="text-black/45 text-xs">⌥ L</span>
      </div>
      <div className="flex items-center p-2 cursor-pointer rounded transition-all duration-300 text-black/88 hover:bg-black/[0.04] [&_.anticon]:mr-2 [&_.anticon]:text-base [&>span]:text-sm" onClick={handleLogout}>
        <LogoutOutlined />
        <span style={{ flex: 1 }}>退出登录</span>
        <span className="text-black/45 text-xs">⌥ Q</span>
      </div>
    </div>
  );

  return (
    <div className="flex items-center h-full">
      <div className="flex items-center justify-center h-9 min-w-[36px] px-2 cursor-pointer transition-all duration-300 rounded-md hover:bg-black/[0.025]">
        <QuestionCircleOutlined />
      </div>
      <div className="flex items-center justify-center h-9 min-w-[36px] px-2 cursor-pointer transition-all duration-300 rounded-md hover:bg-black/[0.025]">
        <GithubOutlined />
      </div>
      <div className="flex items-center justify-center h-9 min-w-[36px] px-2 cursor-pointer transition-all duration-300 rounded-md hover:bg-black/[0.025]">
        <Badge count={5} size="small">
          <BellOutlined />
        </Badge>
      </div>
      <div className="flex items-center justify-center h-9 min-w-[36px] px-2 cursor-pointer transition-all duration-300 rounded-md hover:bg-black/[0.025]">
        <FullscreenOutlined />
      </div>
      <Popover
        content={content}
        trigger="click"
        placement="bottomRight"
        overlayClassName="right-content-popover"
      >
        <div className="flex items-center justify-center h-9 min-w-[36px] px-2 cursor-pointer transition-all duration-300 rounded-md hover:bg-black/[0.025] avatar">
          <Avatar
            size="small"
            src="https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png"
            className="mr-2"
          />
          <span className="text-sm">Vben Admin</span>
        </div>
      </Popover>
    </div>
  );
}
