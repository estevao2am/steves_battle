import { Button, Text } from '@components'
import { ImageBackground, StyleSheet } from 'react-native'
import { Box, BoxProps } from '../../../../components/Box/Box'
import { Icon } from '../../../../components/Icon/Icon'
import { useNavigation } from '@react-navigation/native'
import { images } from '@assets'

interface Props {
    imageUri?: string
    imageWidth: number
}
export function Header({ imageUri, imageWidth }: Props) {
    const navigation = useNavigation()

    function navigateToCamera() {
        navigation.navigate('CameraScreen')
    }

    function navigateToPublishPost() {
        if (imageUri) {
            navigation.navigate('PublishPostScreen', { imageUri })
        }
    }
    return (
        <Box>
            <ImageBackground
                source={imageUri ? { uri: imageUri } : images.imagePlaceholder}
                style={[
                    {
                        width: imageWidth,
                        height: imageWidth,
                    },
                    styles.imageBackground,
                ]}
            >
                {Boolean(imageUri) && (
                    <Button
                        onPress={navigateToPublishPost}
                        preset="ghost"
                        title="Escolher essa"
                        mb="s24"
                    />
                )}
            </ImageBackground>
            <Box {...$optionsStyle}>
                <Text preset="headingSmall">Sua galeria</Text>
                <Icon name="camera" onPress={navigateToCamera} />
            </Box>
        </Box>
    )
}

const $optionsStyle: BoxProps = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 's24',
    paddingVertical: 's16',
}

const styles = StyleSheet.create({
    imageBackground: {
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
})
