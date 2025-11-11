import {TouchableOpacity, TouchableOpacityProps as RNTouchableOpacityProps ,PressableProps} from 'react-native';
import {
  createBox,
  createRestyleComponent,
  spacing,
  SpacingProps,
  BorderProps,
  LayoutProps,
  BackgroundColorProps,
  spacingShorthand,
  SpacingShorthandProps,
  border,
  layout,
  backgroundColor,
} from '@shopify/restyle';
import {Theme} from '../../theme/theme';

export const Box = createBox<Theme>();
export type BoxProps = React.ComponentProps<typeof Box>

type RestyleTypes = BackgroundColorProps<Theme> &
SpacingProps<Theme> &
  LayoutProps<Theme> &
  BorderProps<Theme> &
SpacingShorthandProps<Theme>;

export type TouchableOpacityBoxProps = RNTouchableOpacityProps & RestyleTypes;


export const TouchableOpacityBox = createRestyleComponent<
  TouchableOpacityBoxProps,
  Theme
>([backgroundColor, spacing, spacingShorthand, border, layout],
  TouchableOpacity,
);

export type PressableBoxProps = PressableProps & RestyleTypes;
export const PressableBox = createRestyleComponent<PressableBoxProps, Theme>(
  [backgroundColor, spacing, spacingShorthand, layout, border],
  TouchableOpacity,
);