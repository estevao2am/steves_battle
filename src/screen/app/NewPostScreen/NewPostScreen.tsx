import React, { useRef, useState } from 'react'

import { Screen } from '../../../components/Screen/Screen'
import {
    Dimensions,
    FlatList,
    Image,
    ListRenderItemInfo,
    Pressable,
} from 'react-native'
import { Header } from './components/Header'
import { usePermission } from '../../../services/permission/usePermission'
import { PermissionManager } from '../../../screen/components/PermissionManager/PermissionManager'
import { useMultimediaGetPhoto } from '../../../services/multimedia/useMultimediaGetPhoto'

const SCREEN_WIDTH = Dimensions.get('screen').width // pegar a largura da tela
const NUM_COLUMNS = 4
const ITEM_WIDTH = SCREEN_WIDTH / NUM_COLUMNS

export function NewPostScreen() {
    const [selectedImage, setSelectedImage] = useState<string>()

    const permission = usePermission('photoLibrary')
    const { PhotoList, fetchNextPage } = useMultimediaGetPhoto(
        permission.status === 'granted',
        setSelectedImage
    )

    const flatListRef = useRef<FlatList>(null)

    function onSelectImage(imageUri: string) {
        setSelectedImage(imageUri)
        flatListRef.current?.scrollToOffset({ animated: true, offset: 0 })
    }

    function renderItem({ item }: ListRenderItemInfo<string>) {
        return (
            <Pressable onPress={() => onSelectImage(item)}>
                <Image
                    key={item}
                    source={{ uri: item }}
                    style={{ width: ITEM_WIDTH, height: ITEM_WIDTH }}
                />
            </Pressable>
        )
    }

    return (
        <PermissionManager
            permissionName="photoLibrary"
            description="Permita o app acessar a galeria do dispositivo para fazer o upload de imagens"
        >
            <Screen canGoBack noPaddingHorizontal title="Novo post">
                <FlatList
                    ref={flatListRef}
                    numColumns={NUM_COLUMNS}
                    data={PhotoList}
                    renderItem={renderItem}
                    onEndReached={fetchNextPage}
                    onEndReachedThreshold={0.1}
                    ListHeaderComponent={
                        <Header
                            imageWidth={SCREEN_WIDTH}
                            imageUri={selectedImage}
                        />
                    }
                />
            </Screen>
        </PermissionManager>
    )
}
