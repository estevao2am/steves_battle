import { Text } from '@components'
import { Screen } from '../../../components/Screen/Screen'
import { AppScreenProps } from '../../../routes/navigationType'
import { RadioButtonSelector } from '../../../components/RadioButton/RadioButtonSelector'
import React from 'react'
import {
    useSettingsService,
    useThemePreference,
} from '../../../services/settings/useSettings'

type ThemePreference = 'light' | 'dark' | 'system'

type Option = {
    label: string
    description?: string
    themePreference: ThemePreference
}

const items: Option[] = [
    {
        label: 'Ativado',
        themePreference: 'dark',
    },
    {
        label: 'Desativado',
        themePreference: 'light',
    },
    {
        label: 'Padrão do sistema',
        themePreference: 'system',
        description:
            'A aparência será a mesma que você configurou no seu dispositivo',
    },
]

export function DarkModeScreen({}: AppScreenProps<'DarkModeScreen'>) {
    const themePreference = useThemePreference()
    const { setThemePreference } = useSettingsService()

    const selectedItem = items.find(
        (item) => item.themePreference === themePreference
    )

    function setSelectedItem(item: Option) {
        setThemePreference(item.themePreference)
    }

    return (
        <Screen canGoBack title="Modo escuro">
            <RadioButtonSelector
                items={items}
                selectedItem={selectedItem}
                onSelect={setSelectedItem}
                labelKey="label"
                valueKey="themePreference"
                descriptionKey="description"
            />
            <Text>{JSON.stringify(selectedItem)}</Text>
        </Screen>
    )
}
