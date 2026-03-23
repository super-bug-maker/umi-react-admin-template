import React from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import '@/utils/icons'; // 注册图标库

// 设置 dayjs 全局语言
dayjs.locale('zh-cn');

export function rootContainer(container: React.ReactNode) {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#ff5218ff'
        },
        components: {
          Layout: {
            headerBg: '#ffffff',
            siderBg: '#ffffff',
            bodyBg: '#f0f2f5',
            headerPadding: '0 26px',
          },
          Menu: {
            itemBg: '#ffffff',
          },
        },
      }}
    >
      {container}
    </ConfigProvider>
  );
}
