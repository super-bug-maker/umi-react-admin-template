import { LockOutlined, UserOutlined, AppleFilled, ArrowRightOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Input, message, ConfigProvider } from 'antd';
import { history } from 'umi';
import { useMemoizedFn } from 'ahooks';
import React from 'react';

interface LoginParams {
  username: string;
  password: string;
  remember?: boolean;
}

export default function Login() {
  const onFinish = useMemoizedFn((values: LoginParams) => {
    console.log('Received values of form: ', values);
    message.success('登录成功！');
    history.push('/');
  });

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#000000', // Apple 风格通常使用黑白灰
          borderRadius: 8,
          controlHeight: 44,
        },
      }}
    >
      <div className="flex min-h-screen relative bg-[#F5F5F7] overflow-hidden">
        {/* 左侧品牌区域 - 仅在宽屏显示 */}
        <div className="hidden lg:flex lg:w-1/2 relative bg-[#000] items-center justify-center overflow-hidden">
          {/* 动态背景装饰 */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#1a1a1a_0%,#000000_100%)]"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
           
          <div className="relative z-10 text-center p-12">
            <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-white/10">
              <AppleFilled className="text-6xl text-black" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-6 tracking-tight">Laughing Admin</h1>
            <p className="text-xl text-gray-400 max-w-md mx-auto leading-relaxed">
              为极致体验而生。简洁、高效、优雅的后台管理系统解决方案。
            </p>
          </div>
           
          {/* 底部版权 */}
          <div className="absolute bottom-8 text-gray-600 text-sm">
            © 2024 Laughing Studio. All Rights Reserved.
          </div>
        </div>

        {/* 右侧登录表单 */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative">
          {/* 移动端背景装饰 */}
          <div className="lg:hidden absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="lg:hidden absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>

          <div className="w-full max-w-[420px] z-10">
            <div className="mb-12">
              <div className="lg:hidden w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <AppleFilled className="text-2xl text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">欢迎回来</h2>
              <p className="text-gray-500">请输入您的账号信息以继续</p>
            </div>
            
            <Form
              name="login"
              initialValues={{ remember: true }}
              onFinish={onFinish}
              size="large"
              layout="vertical"
              requiredMark={false}
            >
              <Form.Item
                name="username"
                label={<span className="text-gray-600 font-medium">账号</span>}
                rules={[{ required: true, message: '请输入用户名!' }]}
                className="mb-6"
              >
                <Input 
                  prefix={<UserOutlined className="text-gray-400 mr-2" />} 
                  placeholder="请输入您的账号" 
                  className="bg-white border-gray-200 hover:border-gray-400 focus:border-black focus:shadow-none h-12 rounded-lg text-base"
                />
              </Form.Item>
              
              <Form.Item
                name="password"
                label={<span className="text-gray-600 font-medium">密码</span>}
                rules={[{ required: true, message: '请输入密码!' }]}
                className="mb-6"
              >
                <Input.Password
                  prefix={<LockOutlined className="text-gray-400 mr-2" />}
                  placeholder="请输入您的密码"
                  className="bg-white border-gray-200 hover:border-gray-400 focus:border-black focus:shadow-none h-12 rounded-lg text-base"
                />
              </Form.Item>

              <div className="flex justify-between items-center mb-8">
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox className="text-gray-500">记住我</Checkbox>
                </Form.Item>
                <a className="text-black font-medium hover:underline cursor-pointer" onClick={() => message.info('请联系管理员重置密码')}>
                  忘记密码？
                </a>
              </div>

              <Form.Item className="mb-6">
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  block 
                  className="h-12 text-base font-semibold rounded-lg bg-black hover:bg-gray-800 border-none shadow-xl shadow-black/10 flex items-center justify-center gap-2 group transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  登 录
                  <ArrowRightOutlined className="text-sm opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </Button>
              </Form.Item>
              
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-[#F5F5F7] text-gray-500">其他登录方式</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button className="h-11 border-gray-200 hover:border-gray-400 hover:text-black rounded-lg text-gray-600">
                  手机号登录
                </Button>
                <Button className="h-11 border-gray-200 hover:border-gray-400 hover:text-black rounded-lg text-gray-600">
                  注册账号
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}
