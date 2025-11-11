import React, { useState } from 'react'
import { Box } from '../../../components/Box/Box'
import { AppScreenProps } from '../../../routes/navigationType'
import { TextInput } from '../../../components/TextInput/TextInput'
import { useDebounce } from '../../../hooks/useDebounce'
import { useUserSearch } from '../../../domain/User/useCases/useUserSearch'
import { FlatList, ListRenderItemInfo } from 'react-native'
import { User } from '../../../domain/User/userTypes'
import { ProfileUser } from '../../../components/ProfileUser/ProfileUser'
import { SearchHistory } from './components/SearchHistory'
import { useSearchHistoryService } from '../../../services/searchHistory/useSearchHistoryStore'
import { Screen } from '../../../../src/components/Screen/Screen'
import { Icon } from '../../../../src/components/Icon/Icon'

export function SearchScreen({}: AppScreenProps<'SearchScreen'>) {
    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search)
    const { list } = useUserSearch(debouncedSearch)
    const { addUser } = useSearchHistoryService()

    function renderItem({ item }: ListRenderItemInfo<User>) {
        return (
            <ProfileUser
                onPress={() => addUser(item)}
                user={item}
                avatarProps={{ size: 48 }}
            />
        )
    }

    return (
        <Screen
            canGoBack
            HeaderComponent={
                <TextInput
                    placeholder="Digite a sua busca"
                    value={search}
                    onChangeText={setSearch}
                    LeftComponent={<Icon color="gray3" name="search" />}
                />
            }
        >
            {search.length === 0 ? (
                <SearchHistory />
            ) : (
                <FlatList
                    data={list}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id.toString()}
                />
            )}
        </Screen>
    )
}
