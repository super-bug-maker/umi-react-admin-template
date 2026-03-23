import {
  DoubleLeftOutlined,
  DoubleRightOutlined,
} from '@ant-design/icons';
import { Layout } from 'antd';
import React, { useEffect } from 'react';
import { useLocation, history } from 'umi';
import { useSafeState } from 'ahooks';
import CustomMenu, { MenuItemType } from './Menu';
import styles from './SiderMenu.less';

const { Sider } = Layout;

interface MenuDataItem extends MenuItemType {
  path?: string;
  children?: MenuDataItem[];
}

const mockMenuDatas: MenuDataItem[] = [
  {
    key: '1',
    icon: 'lucide:server-crash',
    label: '用户管理',
    children: [
      {
        key: 'sub1',
        icon: '',
        label: '用户列表',
        path: '/docs',
      },
      {
        key: 'sub2',
        icon: '',
        label: '用户设置',
        path: '/docs/settings',
      },
    ],
  }
];

interface SiderMenuProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  showLabelInCollapsed?: boolean;
}

// 递归查找匹配的菜单项
const findMenuByPath = (menus: MenuDataItem[], pathname: string): { key: string; keyPath: string[] } | null => {
  for (const menu of menus) {
    if (menu.path === pathname) {
      return { key: menu.key, keyPath: [menu.key] };
    }
    if (menu.children) {
      const result = findMenuByPath(menu.children, pathname);
      if (result) {
        return { key: result.key, keyPath: [...result.keyPath, menu.key] };
      }
    }
  }
  return null;
};

// 递归查找 key 对应的 path
const findPathByKey = (menus: MenuDataItem[], key: string): string | undefined => {
  for (const menu of menus) {
    if (menu.key === key) return menu.path;
    if (menu.children) {
      const path = findPathByKey(menu.children, key);
      if (path) return path;
    }
  }
};

export default function SiderMenu({ collapsed, setCollapsed, showLabelInCollapsed }: SiderMenuProps) {
  const location = useLocation();
  const [selectedKeys, setSelectedKeys] = useSafeState<string[]>([]);
  const [openKeys, setOpenKeys] = useSafeState<string[]>([]);

  // 监听路由变化，同步菜单选中状态
  useEffect(() => {
    const result = findMenuByPath(mockMenuDatas, location.pathname);
    if (result) {
      setSelectedKeys([result.key]);
      // 将所有父级 key 加入 openKeys，并去重
      // result.keyPath 包含 [currentKey, parentKey, grandParentKey...] (自底向上)
      // 我们需要展开的是 parentKey 及以上
      const parentKeys = result.keyPath.slice(1);
      setOpenKeys((prev) => {
        const newSet = new Set([...prev, ...parentKeys]);
        return Array.from(newSet);
      });
    } else {
      setSelectedKeys([]);
    }
  }, [location.pathname]);

  const handleMenuClick = ({ key }: { key: string }) => {
    const path = findPathByKey(mockMenuDatas, key);
    if (path) {
      history.push(path);
    }
  };

  const handleOpenChange = (keys: string[]) => {
    setOpenKeys(keys);
  };

  return (
    <Sider
      width={200}
      style={{
        position: 'fixed',
        left: 0,
        top: 64,
        bottom: 0,
        zIndex: 999,
        background: '#fff',
      }}
      collapsible
      collapsed={collapsed}
      trigger={null}
    >
      <div className={styles.siderContent}>
        <CustomMenu
          mode="inline"
          selectedKeys={selectedKeys}
          openKeys={openKeys}
          onOpenChange={handleOpenChange}
          onClick={handleMenuClick}
          style={{ flex: 1, borderRight: 0, overflowY: 'auto' }}
          items={mockMenuDatas}
          collapsed={collapsed}
          showLabelInCollapsed={showLabelInCollapsed}
        />
        <div className={styles.trigger} onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <DoubleRightOutlined /> : <DoubleLeftOutlined />}
        </div>
      </div>
    </Sider>
  );
}
