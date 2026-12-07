import type { $Values } from '@shoplflow/utils';
import type {
  ChildrenProps,
  ColorTokenProps,
  LeftAndRightElementProps,
  SizeVariantProps,
  StyleVariantProps,
  BackgroundColorProps,
} from '../../utils/type/ComponentProps';
import type { HTMLAttributes } from 'react';

export const TagStyleVariants = {
  SOLID: 'SOLID',
  TINT: 'TINT',
  LINE: 'LINE',
} as const;

export const TagSizeVariants = {
  XXS: 'XXS',
  XS: 'XS',
  S: 'S',
  M: 'M',
} as const;

export type TagStyleVariantType = $Values<typeof TagStyleVariants>;
export type TagSizeVariantType = $Values<typeof TagSizeVariants>;

export interface TagProps extends TagOptionProps {}
export interface TagOptionProps
  extends
    SizeVariantProps<TagSizeVariantType>,
    StyleVariantProps<TagStyleVariantType>,
    ColorTokenProps,
    LeftAndRightElementProps,
    ChildrenProps,
    BackgroundColorProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  radius?: boolean;
}
