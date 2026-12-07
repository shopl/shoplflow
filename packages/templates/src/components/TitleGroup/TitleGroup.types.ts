import type { IconButton, TextProps, TooltipProps, IconButtonProps, ChildrenProps } from '@shoplflow/base';
import type { ReactNode, ReactElement } from 'react';

export type ActionsProps = {
  children: ReactNode;
};

export type DescriptionProps = {
  description?: string;
} & TextProps;

export type TitleGroupHelpIconProps = {
  /**
   * 툴팁 내용, 없을 경우 Tooltip 미노출
   */
  tooltipMessage?: string;

  /**
   * 툴팁 오프셋 값
   */
  tooltipOffsetValue?: number;

  /**
   * 툴팁 최대 너비
   */
  tooltipMaxWidth?: number;

  /**
   * 툴팁 위치
   */
  tooltipPlacement?: TooltipProps['placement'];
  /**
   * 아이콘 버튼 클릭 이벤트
   */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

export type TitleGroupHeaderProps = {
  /**
   * 제목
   */
  title: string;

  /**
   * 제목의 타이포그래피 스타일.
   * @deprecated TitleGroup의 depth prop을 사용하세요.
   */
  depth?: 1 | 2 | 3;

  /**
   * 아이템의 총 갯수
   */
  count?: string;

  /**
   * 설명
   */
  description?: string;

  /**
   * 필수 여부 표시
   */
  isRequired?: boolean;
  helpIconProps?: TitleGroupHelpIconProps;
  rightIconButton?: ReactElement<IconButtonProps, typeof IconButton>;
};

export const TitleGroupHeaderBoxSizeVariants = {
  S: 'S',
  M: 'M',
} as const;

export type TitleGroupHeaderBoxSizeVariantType =
  (typeof TitleGroupHeaderBoxSizeVariants)[keyof typeof TitleGroupHeaderBoxSizeVariants];

export interface TitleGroupHeaderBoxProps extends ChildrenProps {
  /**
   * 헤더 줄의 최소 높이. M: 40px (기본), S: 32px (depth 3 Figma 스펙)
   */
  sizeVar?: TitleGroupHeaderBoxSizeVariantType;
}

export interface TitleGroupProps extends ChildrenProps {
  depth?: 1 | 2 | 3;
}
