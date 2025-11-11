import {
    Box,
    BoxProps,
    Icon,
    ScreenProps,
    Text,
    TouchableOpacityBox,
} from '@components'
import { useNavigation } from '@react-navigation/native'

const ICON_SIZE = 20
type props = Pick<ScreenProps, 'title' | 'canGoBack' | 'HeaderComponent'> &
    BoxProps
export function ScreenHeader({
    title,
    canGoBack,
    HeaderComponent,
    ...boxProps
}: props) {
    const navigation = useNavigation()

    if (!title && !canGoBack && !HeaderComponent) {
        return null
    }

    const showBackLabel = !title && !HeaderComponent
    return (
        <Box
            marginBottom="s24"
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
            {...boxProps}
        >
            {canGoBack && (
                <TouchableOpacityBox
                    onPress={navigation.goBack}
                    flexDirection="row"
                    alignItems="center"
                    marginRight={showBackLabel ? 's10' : undefined}
                >
                    <Icon name="arrowLeft" color="primary" size={ICON_SIZE} />
                    {showBackLabel && (
                        <Text preset="paragraphMedium" semiBold ml="s8">
                            Voltar
                        </Text>
                    )}
                </TouchableOpacityBox>
            )}
            {HeaderComponent}
            {title && <Text preset="headingSmall">{title} </Text>}
            {title && <Box width={20} height={20}></Box>}
        </Box>
    )
}

// a box com width de 20 serve para fazer um hack que pode facilitar a posicao dos elementos
