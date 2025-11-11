import { Dimensions, StyleSheet, Text } from 'react-native'
import { Screen } from 'react-native-screens'
import { AppScreenProps } from '../../../routes/navigationType'
import { Icon } from '../../../components/Icon/Icon'
import { useAppSafeArea } from '../../../hooks/useAppSafeArea'
import { useRef, useState } from 'react'
import { PermissionManager } from '../../../screen/components/PermissionManager/PermissionManager'
import {
    Camera,
    Templates,
    useCameraDevice,
    useCameraFormat,
} from 'react-native-vision-camera'
import { useIsFocused } from '@react-navigation/native'
import { useAppState } from '../../../hooks/useAppState'
import { Box, BoxProps } from '@components'

const CAMERA_VIEW = Dimensions.get('screen').width
const CONTROL_HEIGHT = (Dimensions.get('screen').height - CAMERA_VIEW) / 2
const CONTROL_DIFF = 30

export function CameraScreen({ navigation }: AppScreenProps<'CameraScreen'>) {
    const { top } = useAppSafeArea()
    const [flashOn, setFlashOne] = useState(false)
    const [isReady, setIsReady] = useState(false)
    const device = useCameraDevice('back', {
        physicalDevices: [
            'ultra-wide-angle-camera',
            'wide-angle-camera',
            'telephoto-camera',
        ],
    })
    const camera = useRef<Camera>(null)

    const format = useCameraFormat(device, Templates.Instagram)

    const isFocused = useIsFocused()
    const appState = useAppState()

    // so ativa a camera quando a tela esta em foco e o app esta ativo
    const isActive = isFocused && appState == 'active'

    async function takePhoto() {
        if (camera.current) {
            const photoFile = await camera.current?.takePhoto({
                flash: flashOn ? 'on' : 'off',
            })
            navigation.navigate('PublishPostScreen', {
                imageUri: `file://${photoFile?.path}`,
            })
        }
    }

    // funcao que desliga e liga o flash
    function toggleFlash() {
        setFlashOne((prev) => !prev)
    }

    return (
        <PermissionManager
            permissionName="camera"
            description="Permite o Nubble acessar a camera"
        >
            <Box flex={1}>
                {device != null && (
                    <Camera
                        ref={camera}
                        format={format}
                        style={StyleSheet.absoluteFill}
                        device={device}
                        photo={true}
                        isActive={isActive}
                        onInitialized={() => setIsReady(true)}
                    />
                )}
                <Box flex={1} justifyContent="space-between">
                    <Box {...$controlAreaTop} style={{ paddingTop: top }}>
                        <Icon
                            size={20}
                            color="grayWhite"
                            name="arrowLeft"
                            onPress={navigation.goBack}
                        />
                        <Icon
                            size={20}
                            color="grayWhite"
                            name={flashOn ? 'flashOn' : 'flashOff'}
                            onPress={toggleFlash}
                        />
                        <Box width={20} />
                    </Box>

                    <Box {...$controlAreaBottom}>
                        {isReady && (
                            <Icon
                                size={80}
                                name="cameraClick"
                                color="grayWhite"
                                onPress={takePhoto}
                            />
                        )}
                    </Box>
                </Box>
            </Box>
        </PermissionManager>
    )
}

const $controlAreaTop: BoxProps = {
    backgroundColor: 'black60',
    height: CONTROL_HEIGHT - CONTROL_DIFF,
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 's24',
}
const $controlAreaBottom: BoxProps = {
    backgroundColor: 'black60',
    height: CONTROL_HEIGHT + CONTROL_DIFF,
    justifyContent: 'center',
    alignItems: 'center',
}
