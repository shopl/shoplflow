import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Stack';
import Tag from './Tag';
import { TagSizeVariants, TagStyleVariants } from './Tag.types';
import { colorTokens } from '../../styles';
import { buildComponentDocsMarkdown, getLatestComponentVersion, type ComponentChangelogEntry } from '@shoplflow/utils';

/** 컴포넌트별 변경 이력 (최신이 위). 스토리 Docs에 표시됩니다. */
const COMPONENT_CHANGELOG: ComponentChangelogEntry[] = [
  { version: '1.1', date: '2026-12-02', changes: ['sizeVar XXS(높이 16px, caption2_700) 추가'] },
  { version: '1.0', date: '2026-04-22', changes: ['Storybook Docs에 버전·Changelog 섹션 추가'] },
];

const meta = {
  title: 'COMPONENTS/Tag',
  component: Tag,
  parameters: {
    version: getLatestComponentVersion(COMPONENT_CHANGELOG),
    docs: {
      description: {
        component: buildComponentDocsMarkdown({
          summary: 'Tag 컴포넌트입니다.',
          changelog: COMPONENT_CHANGELOG,
        }),
      },
    },
  },
  argTypes: {
    sizeVar: {
      options: Object.values(TagSizeVariants),
      control: { type: 'select' },
      description: '태그의 크기를 설정합니다.',
      defaultValue: 'M',
    },
    styleVar: {
      options: Object.values(TagStyleVariants),
      control: { type: 'select' },
      description: '태그의 스타일을 설정합니다.',
      defaultValue: 'SOLID',
    },
    color: {
      options: Object.keys(colorTokens),
      control: { type: 'select' },
      description: '태그의 색상을 설정합니다. (styleVar에 따라 적용)',
    },
    children: {
      control: { type: 'text' },
      description: '태그에 표시할 내용을 설정합니다.',
    },
  },
} satisfies Meta<typeof Tag>;

export default meta;

type Story = StoryObj<typeof Tag>;

export const Playground: Story = {
  args: {
    sizeVar: 'M',
    styleVar: 'SOLID',
    children: '태그에요',
  },
  render: (args) => (
    <Stack>
      <Tag {...args} />
    </Stack>
  ),
};

export const Solid: Story = {
  args: {
    sizeVar: 'M',
    styleVar: 'SOLID',
    children: 'SOLID',
  },
  render: (args) => (
    <Stack>
      <Tag {...args} />
    </Stack>
  ),
};

export const Tint: Story = {
  args: {
    sizeVar: 'M',
    styleVar: 'TINT',
    children: 'TINT',
  },
  render: (args) => (
    <Stack>
      <Tag {...args} />
    </Stack>
  ),
};

export const Line: Story = {
  args: {
    sizeVar: 'M',
    styleVar: 'LINE',
    children: 'LINE',
  },
  render: (args) => (
    <Stack>
      <Tag {...args} />
    </Stack>
  ),
};

export const SmallSize: Story = {
  args: {
    sizeVar: 'S',
    styleVar: 'SOLID',
    children: 'Small',
  },
  render: (args) => (
    <Stack>
      <Tag {...args} />
    </Stack>
  ),
};

export const ExtraSmallSize: Story = {
  args: {
    sizeVar: 'XS',
    styleVar: 'TINT',
    children: 'XS',
  },
  render: (args) => (
    <Stack>
      <Tag {...args} />
    </Stack>
  ),
};

export const ExtraExtraSmallSize: Story = {
  args: {
    sizeVar: 'XXS',
    styleVar: 'SOLID',
    children: 'XXS',
  },
  render: (args) => (
    <Stack direction='row' spacing='spacing08' align='center'>
      <Tag {...args} styleVar='SOLID' />
      <Tag {...args} styleVar='TINT' />
      <Tag {...args} styleVar='LINE' />
      <Tag {...args} styleVar='SOLID' radius />
      <Tag {...args} styleVar='TINT' radius />
      <Tag {...args} styleVar='LINE' radius />
    </Stack>
  ),
};
