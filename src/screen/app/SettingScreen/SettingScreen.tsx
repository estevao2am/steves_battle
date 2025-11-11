import React from 'react'
import { Screen } from '../../../components/Screen/Screen'
import { AppScreenProps } from '../../../routes/navigationType'
import { Button } from '@components'
import { useAuthSignOut } from '../../../domain/Auth/useCases/useAuthSignOut'
import { MenuItem, MenuItemProps } from './components/MenuItem'
import { FlatList, ListRenderItemInfo } from 'react-native'
import { Separator } from '../../../components/Separator/Separator'

export function SettingScreen({ navigation }: AppScreenProps<'SettingScreen'>) {
    const { isLoading, signOut } = useAuthSignOut()

    const items: MenuItemProps[] = [
        { label: 'Termos de uso', onPress: () => {} },
        { label: 'Politica de privacidade', onPress: () => {} },
        {
            label: 'Modo escuro',
            onPress: () => navigation.navigate('DarkModeScreen'),
        },
    ]

    function renderItem({ item }: ListRenderItemInfo<MenuItemProps>) {
        return <MenuItem {...item} />
    }

    return (
        // flex = 1 pwermite tirar o corte da tela e a lista ocupa toda a tela
        <Screen canGoBack title="Configurações" flex={1}>
            <FlatList
                data={items}
                renderItem={renderItem}
                bounces={false} // pequena movimentacao da lista
                ItemSeparatorComponent={Separator}
                ListFooterComponent={
                    <Button
                        loading={isLoading}
                        title="Sair da conta"
                        onPress={signOut}
                        marginTop="s48"
                    />
                }
            />
        </Screen>
    )
}
