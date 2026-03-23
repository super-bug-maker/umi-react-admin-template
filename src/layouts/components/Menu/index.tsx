import React, { CSSProperties, ReactNode, useEffect } from 'react';
import { DownOutlined } from '@ant-design/icons';
import { Popover, theme } from 'antd';
import { useSafeState, useMemoizedFn } from 'ahooks';
import { Icon } from '@iconify/react';
import styles from './index.less';

export interface MenuItemType {
  key: string;
  label: ReactNode;
  icon?: ReactNode | string;
  children?: MenuItemType[];
  type?: 'group' | 'divider';
}

export interface MenuProps {
  items: MenuItemType[];
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  openKeys?: string[];
  defaultOpenKeys?: string[];
  mode?: 'inline' | 'vertical';
  style?: CSSProperties;
  className?: string;
  collapsed?: boolean;
  showLabelInCollapsed?: boolean;
  onOpenChange?: (openKeys: string[]) => void;
  onClick?: (info: { key: string; keyPath: string[] }) => void;
  onSelect?: (info: { key: string; selectedKeys: string[] }) => void;
}

// 简单的 classnames 替代函数
const cx = (...args: (string | undefined | null | false | { [key: string]: boolean | undefined })[]) => {
  return args
    .flatMap((arg) => {
      if (!arg) return [];
      if (typeof arg === 'string') return [arg];
      if (typeof arg === 'object') {
        return Object.keys(arg).filter((k) => arg[k]);
      }
      return [];
    })
    .join(' ');
};

export default function CustomMenu(props: MenuProps) {
  const {
    items,
    style,
    className,
    collapsed,
    showLabelInCollapsed,
    onClick,
    onOpenChange,
    onSelect,
  } = props;

  // 状态管理
  const [selectedKeys, setSelectedKeys] = useSafeState<string[]>(
    props.selectedKeys || props.defaultSelectedKeys || []
  );

  const [openKeys, setOpenKeys] = useSafeState<string[]>(
    props.openKeys || props.defaultOpenKeys || []
  );

  // 控制 Popover 的显示状态，key 为当前展示 Popover 的菜单项 key
  const [popupOpenKey, setPopupOpenKey] = useSafeState<string>('');

  const { token } = theme.useToken();

  // 同步外部受控属性
  useEffect(() => {
    if (props.selectedKeys !== undefined) {
      setSelectedKeys(props.selectedKeys);
    }
  }, [props.selectedKeys]);

  useEffect(() => {
    if (props.openKeys !== undefined) {
      setOpenKeys(props.openKeys);
    }
  }, [props.openKeys]);

  const handleTitleClick = useMemoizedFn((key: string) => {
    if (collapsed) return; // 收起模式下暂不支持展开子菜单

    const newOpenKeys = openKeys.includes(key)
      ? openKeys.filter((k) => k !== key)
      : [...openKeys, key];

    if (props.openKeys === undefined) {
      setOpenKeys(newOpenKeys);
    }
    onOpenChange?.(newOpenKeys);
  });

  const handleItemClick = useMemoizedFn((key: string, keyPath: string[]) => {
    onClick?.({ key, keyPath });

    if (props.selectedKeys === undefined) {
      setSelectedKeys([key]);
    }
    onSelect?.({ key, selectedKeys: [key] });

    // 点击菜单项时，关闭所有 Popover
    setPopupOpenKey('');
  });

  // 辅助函数：判断子孙节点是否被选中
  const checkChildSelected = (children: MenuItemType[]): boolean => {
    return children.some((child) => {
      if (selectedKeys.includes(child.key)) return true;
      if (child.children) return checkChildSelected(child.children);
      return false;
    });
  };

  // 辅助函数：渲染图标
  const renderIcon = (icon?: ReactNode | string) => {
    if (!icon) return null;
    if (typeof icon === 'string') {
      return <span className={styles.icon}><Icon icon={icon} width="16" height="16" /></span>;
    }
    return <span className={styles.icon}>{icon}</span>;
  };

  // 递归渲染
  const renderItems = (
    menuItems: MenuItemType[],
    level: number = 1,
    parentKeys: string[] = [],
    isPopup: boolean = false
  ) => {
    return menuItems.map((item) => {
      const isSubMenu = item.children && item.children.length > 0;
      const isOpen = openKeys.includes(item.key);
      const isSelected = selectedKeys.includes(item.key);
      const currentKeyPath = [item.key, ...parentKeys];

      // 计算有效折叠状态：只有当全局 collapsed 为 true 且不在 Popup 中时才折叠
      const effectiveCollapsed = collapsed && !isPopup;

      // 计算 paddingLeft:
      // 1. 如果 effectiveCollapsed (一级菜单收起状态)，padding 由 CSS 控制 (通常为 0)
      // 2. 如果 isPopup (Popover 内的子菜单)，层级从 2 开始。Level 2 设为 4px，后续每层增加 16px
      // 3. 正常状态 (Inline 模式)，基础 16px + (level - 1) * 24px
      let paddingLeft: number | undefined;
      
      if (effectiveCollapsed) {
        paddingLeft = undefined;
      } else if (isPopup) {
        paddingLeft = 4 + (level - 2) * 16;
      } else {
        paddingLeft = 16 + (level - 1) * 24;
      }

      if (isSubMenu) {
        const isChildSelected = checkChildSelected(item.children || []);

        // 特殊处理：一级菜单收起状态下，使用 Popover 展示子菜单
        if (effectiveCollapsed && level === 1) {
          return (
            <Popover
              key={item.key}
              placement="rightTop"
              trigger="hover"
              open={popupOpenKey === item.key}
              onOpenChange={(visible: boolean) => setPopupOpenKey(visible ? item.key : '')}
              overlayClassName={styles.menuPopup}
              content={
                <div
                  className={cx(styles.menu, styles.popupMenu)}
                  style={{
                    '--menu-primary-color': token.colorPrimary,
                    '--menu-primary-bg': token.colorPrimaryBg,
                  } as React.CSSProperties}
                >
                  <ul>{renderItems(item.children!, level + 1, currentKeyPath, true)}</ul>
                </div>
              }
            >
              <li key={item.key}>
                <div
                  className={cx(styles.submenuTitle, {
                    [styles.active]: isChildSelected,
                    [styles.collapsed]: true, // 强制 collapsed 样式
                  })}
                  style={{ paddingLeft }}
                  // 在收起状态下，点击一级菜单不应该触发展开逻辑，或者保持现状
                  onClick={() => handleTitleClick(item.key)}
                >
                  {renderIcon(item.icon)}
                  <span className={styles.title}>{item.label}</span>
                  {/* 在 collapsed 且 showLabelInCollapsed 为 true 时，不显示箭头，因为是垂直布局，且子菜单是 Popover */}
                  <DownOutlined className={cx(styles.arrow, { [styles.open]: isOpen })} />
                </div>
              </li>
            </Popover>
          );
        }

        return (
          <li key={item.key}>
            <div
              className={cx(styles.submenuTitle, {
                [styles.active]: isChildSelected,
                [styles.collapsed]: effectiveCollapsed,
              })}
              style={{ paddingLeft }}
              onClick={() => handleTitleClick(item.key)}
            >
              {renderIcon(item.icon)}
              <span className={styles.title}>{item.label}</span>
              <DownOutlined className={cx(styles.arrow, { [styles.open]: isOpen })} />
            </div>
            <div className={cx(styles.submenuContent, { [styles.open]: isOpen })}>
              <div>
                <ul>{renderItems(item.children!, level + 1, currentKeyPath, isPopup)}</ul>
              </div>
            </div>
          </li>
        );
      }

      return (
        <li key={item.key}>
          <div
            className={cx(styles.menuItem, {
              [styles.selected]: isSelected,
              [styles.collapsed]: effectiveCollapsed,
            })}
            style={{ paddingLeft }}
            onClick={() => handleItemClick(item.key, currentKeyPath)}
          >
            {renderIcon(item.icon)}
            <span className={styles.title}>{item.label}</span>
          </div>
        </li>
      );
    });
  };

  return (
    <div
      className={cx(styles.menu, className, {
        [styles.collapsed]: collapsed,
        [styles.showLabel]: showLabelInCollapsed,
      })}
      style={{
        ...style,
        '--menu-primary-color': token.colorPrimary,
        '--menu-primary-bg': token.colorPrimaryBg,
      } as React.CSSProperties}
    >
      <ul>{renderItems(items)}</ul>
    </div>
  );
}
