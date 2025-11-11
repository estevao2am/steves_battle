import { Appearance, ColorSchemeName, Platform, StatusBar } from 'react-native'
import { AppColorScheme, ThemePreference } from './settingsType'
import { colors } from '../../../src/theme/colors'

/**
 * Define o tema com base na preferência do utilizador
 * (light, dark ou system).
 */
function onChangeThemePreference(
    themePreference: ThemePreference
): AppColorScheme {
    if (themePreference === 'system') {
        const colorScheme = Appearance.getColorScheme()
        return colorScheme ?? 'light'
    }
    return themePreference
}

/**
 * Reage a mudanças do sistema (modo claro/escuro)
 * apenas quando o utilizador está em modo “system”.
 */
function onSystemChange(
    color: ColorSchemeName,
    themePreference: ThemePreference
): AppColorScheme | null {
    if (themePreference === 'system') {
        return color ?? 'light'
    }
    return null
}

/**
 * Atualiza a StatusBar consoante o tema ativo.
 */
function handleStatusBar(appColor: AppColorScheme) {
    StatusBar.setBarStyle(
        appColor === 'dark' ? 'light-content' : 'dark-content',
        true
    )

    if (Platform.OS === 'android') {
        StatusBar.setBackgroundColor(
            appColor === 'dark'
                ? colors.palette.grayBlack
                : colors.palette.grayWhite
        )
    }
}

/**
 * Serviço central de gestão de tema.
 * ⚙️ Mantém toda a lógica isolada (sem importar Zustand!)
 */
export const settingsService = {
    onChangeThemePreference,
    onSystemChange,
    handleStatusBar,
}
