import { ImageSourcePropType } from 'react-native';

export const Icons = {
  backDark: require('./back_dark.png') as ImageSourcePropType,
  backLight: require('./back_light.png') as ImageSourcePropType,
  mail: require('./mail.png') as ImageSourcePropType,
  lock: require('./lock.png') as ImageSourcePropType,
  eye: require('./eye.png') as ImageSourcePropType,
} as const;

export type IconName = keyof typeof Icons;
