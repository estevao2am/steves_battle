import React from 'react'

import { Text } from '../../../components/Text/Text'
import { Screen } from '../../../components/Screen/Screen'
import { AppTabScreenProps } from '../../../routes/navigationType'

export function FavoriteScreen({}: AppTabScreenProps<'FavoriteScreen'>) {
    return (
        <Screen>
            <Text preset="headingSmall">Favorite Screen</Text>
        </Screen>
    )
}
