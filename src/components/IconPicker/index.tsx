import React, { useState, useEffect } from 'react';
import { Modal, Input, Empty, Pagination } from 'antd';
import { Icon } from '@iconify/react';
import { useMemoizedFn, useCreation } from 'ahooks';
import { ALL_ICONS } from '@/utils/icons';

export interface IconPickerProps {
  /** 弹窗是否打开 */
  open: boolean;
  /** 关闭弹窗的回调 */
  onCancel: () => void;
  /** 确认选择的回调 */
  onChange: (iconName: string) => void;
  /** 当前选中的图标 */
  value?: string;
}

function IconPicker({ open, onCancel, onChange, value }: IconPickerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIcon, setSelectedIcon] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 48; // 8 * 6

  // 当弹窗打开时，初始化状态
  useEffect(() => {
    if (open) {
      setSelectedIcon(value || '');
      setSearchTerm('');
      setCurrentPage(1);
    }
  }, [open, value]);

  // 过滤图标列表
  const filteredIcons = useCreation(() => {
    if (!searchTerm) return ALL_ICONS;
    const lowerTerm = searchTerm.toLowerCase();
    return ALL_ICONS.filter((icon) => icon.toLowerCase().includes(lowerTerm));
  }, [searchTerm]);

  // 当前页显示的图标
  const currentIcons = useCreation(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredIcons.slice(start, start + pageSize);
  }, [filteredIcons, currentPage, pageSize]);

  // 处理搜索
  const handleSearch = useMemoizedFn((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // 搜索时重置到第一页
  });

  // 处理图标选择
  const handleSelect = useMemoizedFn((icon: string) => {
    setSelectedIcon(icon);
  });

  // 处理确认
  const handleOk = useMemoizedFn(() => {
    onChange(selectedIcon);
    onCancel();
  });

  return (
    <Modal
      title="选择图标"
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      width={720}
      destroyOnHidden
      okText="确认"
      cancelText="取消"
      maskClosable={false}
    >
      <div className="flex flex-col gap-4">
        <Input.Search
          placeholder="搜索图标名称（如：user, home, settings）"
          allowClear
          onChange={handleSearch}
          className="mb-2"
        />

        <div className="h-[360px] overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50">
          {currentIcons.length > 0 ? (
            <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">
              {currentIcons.map((icon) => (
                <div
                  key={icon}
                  className={`
                    flex flex-col items-center justify-center p-2 rounded cursor-pointer transition-all duration-200
                    hover:bg-blue-100 hover:shadow-sm border border-transparent
                    ${selectedIcon === icon ? '!bg-blue-100 !border-blue-500 ring-1 ring-blue-500' : 'bg-white'}
                  `}
                  onClick={() => handleSelect(icon)}
                  title={icon}
                >
                  <Icon
                    icon={icon}
                    width="24"
                    height="24"
                    className={selectedIcon === icon ? 'text-blue-600' : 'text-gray-600'}
                  />
                  <span className="text-[10px] mt-2 truncate w-full text-center text-gray-500 select-none">
                    {icon}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <Empty description="未找到匹配的图标" image={Empty.PRESENTED_IMAGE_SIMPLE} />
            </div>
          )}
        </div>

        <div className="flex flex-wrap justify-between items-center pt-4 gap-4 border-t mt-2">
          <div className="text-xs text-gray-500 flex-1 min-w-[200px] flex items-center gap-2 overflow-hidden">
            <span className="flex-shrink-0">已选择:</span>
            {selectedIcon ? (
              <div className="flex items-center gap-1.5 text-blue-600 truncate">
                <Icon icon={selectedIcon} width="16" height="16" className="flex-shrink-0" />
                <span className="font-medium truncate" title={selectedIcon}>
                  {selectedIcon}
                </span>
              </div>
            ) : (
              '无'
            )}
          </div>
          <Pagination
            current={currentPage}
            total={filteredIcons.length}
            pageSize={pageSize}
            onChange={setCurrentPage}
            showSizeChanger={false}
            showTotal={(total: number) => `共 ${total} 个图标`}
            size="small"
            className="flex-shrink-0 ml-auto"
          />
        </div>
      </div>
    </Modal>
  );
}

export default IconPicker;
