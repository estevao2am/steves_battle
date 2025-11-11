import { Button, Text } from '@components'
import React, { useState } from 'react'
import { Dimensions } from 'react-native'
import { Image } from 'react-native'
import { AppScreenProps } from '../../../routes/navigationType'
import { Screen } from '../../../components/Screen/Screen'
import { TextInput } from '../../../components/TextInput/TextInput'
import { useToastService } from '../../../services/toast/useToast'
import { usePostCreate } from '../../../domain/Post/useCases/usePostCreate'

const IMAGE_WIDTH = Dimensions.get('screen').width / 2 // metade da largura da tela

export function PublishPostScreen({
    route,
    navigation,
}: AppScreenProps<'PublishPostScreen'>) {
    const imageUri = route.params.imageUri
    const [description, setDescription] = useState('')

    const { showToast } = useToastService()

    const { createPost, isPending } = usePostCreate({
        onSuccess: () => {
            navigation.navigate('AppTabNavigator', { screen: 'HomeScreen' }) // acessar rotas dentro da outra
            showToast({ message: 'Foto publicada', type: 'success' })
        },
    })

    function publishPost() {
        createPost({ description, imageUri })
    }
    return (
        <Screen scrollable canGoBack title="Novo Post">
            <Image
                source={{ uri: imageUri }}
                style={{
                    width: IMAGE_WIDTH,
                    height: IMAGE_WIDTH,
                    alignSelf: 'center',
                    marginTop: 16,
                }}
            />

            <Text preset="headingSmall" marginTop="s32" marginBottom="s10">
                Escreva uma legenda
            </Text>

            <TextInput
                value={description}
                placeholder="Digite aqui"
                onChangeText={setDescription}
                containerProps={{ borderWidth: 0 }}
            />
            <Button
                marginTop="s56"
                title="Publicar post"
                onPress={publishPost}
                loading={isPending}
                disabled={description.length < 1}
            />
        </Screen>
    )
}
