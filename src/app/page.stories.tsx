import type { Meta, StoryObj } from '@storybook/react';
import Home from './page';

const meta: Meta<typeof Home> = {
  // 사이드바에서 'Pages'라는 폴더 아래 'Home'으로 분류됩니다.
  title: 'Pages/Home',
  component: Home,
  parameters: {
    nextjs: {
      appDirectory: true,
    },
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof Home>;

export const Default: Story = {};