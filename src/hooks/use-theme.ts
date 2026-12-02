import { useColorScheme } from 'react-native';

import { Colors, type Palette } from '@/constants/theme';

/** Current colour palette, following the system light/dark setting. */
export function useTheme(): Palette {
  return useColorScheme() === 'light' ? Colors.light : Colors.dark;
}
