import React from 'react'
import { FlatList, ListRenderItemInfo } from 'react-native'
import { Box } from '../../../../components/Box/Box'
import { Text } from '@components'
import { User } from '../../../../domain/User/userTypes'
import { ProfileUser } from '../../../../components/ProfileUser/ProfileUser'
import { useSearchHistory, useSearchHistoryService } from '../../../../services/searchHistory/useSearchHistoryStore'
import { Icon } from '../../../../components/Icon/Icon'

// este componente renderizará a lista das buscas recentes

export function SearchHistory() {
    const userList = useSearchHistory()
    const {removeUser} = useSearchHistoryService()
    function renderItem({ item }: ListRenderItemInfo<User>) {
        return <ProfileUser user={item}  avatarProps={{size:48}}
        RightComponent={<Icon color="primary" name='trash' onPress={()=> removeUser(item.id)}/>}
        />
    }
    return (
        <Box>
            <FlatList 
                ListHeaderComponent={
                    <Text marginBottom='s16' preset="headingMedium">Buscas Recentes</Text>
                }
                keyExtractor={(_, index) => index.toString()}
                data={userList}
                renderItem={renderItem}
            />
        </Box>
    )
}
