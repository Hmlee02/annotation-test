import type { Meta, StoryObj } from '@storybook/react';
import SubscriptionPage from './page';

/**
 * # Subscription Page Annotations
 *
 * ## Root Element
 * 🎯 **Focus Order: 1**
 *
 * ## Input Field Background
 * 🔘 **BUTTON**
 * **Name:** Rectangle 29
 * **States:** Default
 * **Contrast Check:** none
 *
 * ## Signature Image
 * 🔵 **ALT TEXT IMAGE**
 * **Name:** ci\_signature1 1
 * **alt=**'ci\_signature1 1'
 *
 * ## Profile Photo
 * 🔵 **ALT TEXT IMAGE**
 * **Name:** Photo
 * **alt=**'Photo'
 *
 * ## Background Image
 * 🔵 **ALT TEXT IMAGE**
 * **Name:** image 23
 * **alt=**'image 23'
 *
 * ## Netflix Image
 * 🔵 **ALT TEXT IMAGE**
 * **Name:** Gemini\_Generated\_Image\_kha2l7kha2l7kha2 2
 * **alt=**'Gemini\_Generated\_Image\_kha2l7kha2l7kha2 2'
 *
 * ## YouTube Image
 * 🔵 **ALT TEXT IMAGE**
 * **Name:** Gemini\_Generated\_Image\_mmtjc9mmtjc9mmtj 2
 * **alt=**'Gemini\_Generated\_Image\_mmtjc9mmtjc9mmtj 2'
 */
const meta: Meta<typeof SubscriptionPage> = {
  title: 'Pages/Subscription',
  component: SubscriptionPage,
  parameters: {
    // Next.js 라우터 모킹 (Link 컴포넌트 등을 위해 필요)
    nextjs: {
      appDirectory: true,
    },
    // 레이아웃 설정
    layout: 'fullscreen',
    // 접근성 애드온 설정 (자동 검사)
    a11y: {
      config: {
        rules: [
          { id: 'color-contrast', enabled: true },
          { id: 'image-alt', enabled: true }, // Alt 텍스트 누락 여부 검사
        ],
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof SubscriptionPage>;

/**
 * 기본 페이지 뷰입니다.
 * Annotation에 명시된 모든 이미지가 렌더링되는지 확인합니다.
 */
export const Default: Story = {
  render: () => <SubscriptionPage />,
};

/**
 * 접근성 테스트용 뷰
 * 스크린 리더가 읽을 텍스트들이 올바르게 적용되었는지 검증합니다.
 */
export const AccessibilityCheck: Story = {
  render: () => <SubscriptionPage />,
  play: async ({ canvasElement }) => {
    // 이곳에 인터랙션 테스트 코드를 추가할 수 있습니다.
    // 예: 버튼 클릭 시 포커스 이동 등 (Annotation의 Focus Order: 1 확인)
    console.log('Accessibility Check Loaded');
  },
};
