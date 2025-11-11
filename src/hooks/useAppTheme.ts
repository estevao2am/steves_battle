import { useTheme } from '@shopify/restyle'
import { Theme } from '../../src/theme/theme'

export function useAppTheme() {
    return useTheme<Theme>()
}
