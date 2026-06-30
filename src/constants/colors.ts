export const Colors = {
  // Blue Tones
  yaleBlue: '#0F4C90',
  cerulean: '#1F91DD',
  navy: '#001849',
  babyBlueEyes: '#A8C8FF',

  // White Tones
  azureishWhite: '#D6E3FF',
  water: '#CEE5FF',

  // Gray Tones
  cultured: '#F6F3F6',
  tangaGray: '#43474E',
  auroMetalSaurus: '#74777F',
  silverFoil: '#AFAFAF',
  crayola: '#9DB3B8',

  // Orange Tones
  orange: '#FA974A',
  orangeTransparent: 'rgba(250, 151, 74, 0.2)',

  // Red Tones
  red: '#BA1A1A',
  darkChocolate: '#410002',
  palePink: '#FFDAD6',

  // Standard
  white: '#FFFFFF',
  black: '#000000',

  // Transparent
  navyTransparent: 'rgba(17, 90, 142, 0.1)',

  // Profile/Settings
  profileYellow: '#EFCC59',
  profileYellowBackground: '#FCEFD0',
  profileGreen: '#5AAF75',
  profileGreenBackground: '#D4F4DC',
  profileRed: '#D25F64',
  profileRedBackground: '#FDD8D8',
  profilePurple: '#5D62CD',
  profilePurpleBackground: '#D7DAFE',
} as const;

import { ColorValue } from 'react-native';

export const Gradients: Record<string, readonly [ColorValue, ColorValue, ...ColorValue[]]> = {
  primary: [Colors.navy, Colors.yaleBlue, Colors.cerulean],
  landing: ['rgba(0, 24, 73, 0)', 'rgba(0, 24, 73, 1)'],
} as const;
