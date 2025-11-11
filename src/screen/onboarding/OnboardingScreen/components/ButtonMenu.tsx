import { Text } from '@components'
import { Box, PressableBox } from '../../../../components/Box/Box'
import { Icon } from '../../../../components/Icon/Icon'
import { OnboardingPageProps } from './OnboardingPage'

type BottomMenuProps = Pick<
    OnboardingPageProps,
    'onPressNext' | 'onPressSkip'
> & {
    isLast: boolean
}
export function ButtonMenu({
    onPressNext,
    onPressSkip,
    isLast,
}: BottomMenuProps) {
    const nexText = isLast ? 'Começar' : 'Próximo'
    return (
        <Box flexDirection="row" justifyContent="space-between">
            <PressableBox hitSlop={10} onPress={onPressSkip}>
                <Text semiBold color="gray2">
                    Pular
                </Text>
            </PressableBox>
            <PressableBox
                hitSlop={10}
                onPress={onPressNext}
                flexDirection="row"
                alignItems="center"
            >
                <Text marginRight="s4" bold>
                    {nexText}
                </Text>
                <Icon name="arrowRight" color="carrotSecondary" />
            </PressableBox>
        </Box>
    )
}
