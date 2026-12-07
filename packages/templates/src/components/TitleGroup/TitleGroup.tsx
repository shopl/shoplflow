import { Icon, IconButton, Stack, StackContainer, Text, Tooltip } from '@shoplflow/base';
import { createContext, useContext } from 'react';
import { StyledRequired, getTypographyAndColor } from './TitleGroup.styled';
import type {
  ActionsProps,
  DescriptionProps,
  TitleGroupHeaderBoxProps,
  TitleGroupHeaderBoxSizeVariantType,
  TitleGroupHeaderProps,
  TitleGroupProps,
  TitleGroupHelpIconProps,
} from './TitleGroup.types';
import { HelpLineIcon } from '@shoplflow/shopl-assets';

interface TitleGroupContextValue {
  depth: 1 | 2 | 3;
}

const TitleGroupContext = createContext<TitleGroupContextValue | null>(null);

const useTitleGroupContext = () => {
  const context = useContext(TitleGroupContext);
  return context ?? { depth: 1 as const };
};

const TitleGroupHelpIcon = ({
  tooltipPlacement,
  tooltipOffsetValue,
  tooltipMessage,
  onClick,
}: TitleGroupHelpIconProps) => {
  return (
    <Tooltip
      placement={tooltipPlacement}
      offset={tooltipOffsetValue}
      trigger={
        <IconButton styleVar={'GHOST'} sizeVar={'XS'} onClick={onClick}>
          <Icon iconSource={HelpLineIcon} color={'neutral400'} />
        </IconButton>
      }
      popper={tooltipMessage && <Tooltip.Content content={tooltipMessage} />}
    />
  );
};

const Actions = ({ children }: ActionsProps) => {
  return <Stack.Horizontal align='center'>{children}</Stack.Horizontal>;
};

const HEADER_BOX_MIN_HEIGHT: Record<TitleGroupHeaderBoxSizeVariantType, string> = {
  S: '32px',
  M: '40px',
};

const HeaderBox = ({ children, sizeVar = 'M' }: TitleGroupHeaderBoxProps) => {
  return (
    <StackContainer.Horizontal
      align='center'
      width='100%'
      minHeight={HEADER_BOX_MIN_HEIGHT[sizeVar]}
      height='auto'
      justify='space-between'
    >
      {children}
    </StackContainer.Horizontal>
  );
};

const Header = ({
  title,
  isRequired,
  count,
  helpIconProps,
  rightIconButton,
  depth: depthProp,
}: TitleGroupHeaderProps) => {
  const { depth: contextDepth } = useTitleGroupContext();
  const depth = depthProp ?? contextDepth;
  const { color, typography } = getTypographyAndColor(depth);

  return (
    <Stack.Horizontal align='center'>
      <Stack.Horizontal spacing='spacing04' align='center' justify='center'>
        <Text color={color} typography={typography} wordBreak={'break-all'} role='heading'>
          {title}
        </Text>
        {isRequired && <StyledRequired>*</StyledRequired>}
        {Boolean(count) && (
          <Text typography='body1_700' color='primary300'>
            {count}
          </Text>
        )}
      </Stack.Horizontal>
      {rightIconButton}
      {helpIconProps && <TitleGroupHelpIcon {...helpIconProps} />}
    </Stack.Horizontal>
  );
};

const Description = ({ description, ...rest }: DescriptionProps) => {
  const { depth } = useTitleGroupContext();
  const typography = depth === 1 ? 'paragraph1' : 'paragraph2';

  return (
    <StackContainer.Vertical padding='0px 0px 12px' height='auto'>
      <Text typography={typography} color='neutral500' wordBreak='break-all' whiteSpace='pre-line' {...rest}>
        {description}
      </Text>
    </StackContainer.Vertical>
  );
};

const TitleGroup = ({ children, depth = 1 }: TitleGroupProps) => {
  return (
    <TitleGroupContext.Provider value={{ depth }}>
      <Stack.Vertical width='100%' data-shoplflow={'Title'}>
        {children}
      </Stack.Vertical>
    </TitleGroupContext.Provider>
  );
};

TitleGroup.HeaderBox = HeaderBox;
TitleGroup.Header = Header;
TitleGroup.Actions = Actions;
TitleGroup.Description = Description;

export default TitleGroup;
