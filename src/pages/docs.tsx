import React, { useState } from 'react';
import { Button, Card } from 'antd';
import { Icon } from '@iconify/react';
import IconPicker from '@/components/IconPicker';

export default function DocsPage() {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [currentIcon, setCurrentIcon] = useState('lucide:smile');

  return (
    <div className="p-6">
      <Card title="图标选择器示例">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center p-4 border rounded bg-gray-50 min-w-[100px]">
              <span className="text-gray-500 text-sm mb-2">当前图标</span>
              <Icon icon={currentIcon} width="48" height="48" className="text-blue-600" />
              <span className="text-xs text-gray-400 mt-1">{currentIcon}</span>
            </div>
            
            <Button type="primary" onClick={() => setIsPickerOpen(true)}>
              更换图标
            </Button>
          </div>

          <IconPicker
            open={isPickerOpen}
            value={currentIcon}
            onCancel={() => setIsPickerOpen(false)}
            onChange={(icon) => setCurrentIcon(icon)}
          />
        </div>
      </Card>
    </div>
  );
}
