import { addCollection } from '@iconify/react';
import type { IconifyJSON } from '@iconify/types';
import lucideIcons from '@iconify-json/lucide/icons.json';

// 注册图标集
// 使用 try-catch 防止重复注册或其他加载错误影响页面
try {
  addCollection(lucideIcons as IconifyJSON);
  console.log('Lucide icons registered successfully');
} catch (e) {
  console.error('Failed to load lucide icons:', e);
}

// 获取所有图标名称（包含前缀）
const lucidePrefix = lucideIcons.prefix || 'lucide';
export const ALL_ICONS = Object.keys(lucideIcons.icons || {}).map(
  (name) => `${lucidePrefix}:${name}`
);
