import { ImageSourcePropType } from 'react-native';

export const Images = {
  brandRingOuter: require('./brand_ring_outer.png') as ImageSourcePropType,
  brandRingInner: require('./brand_ring_inner.png') as ImageSourcePropType,
} as const;

export type ImageName = keyof typeof Images;
