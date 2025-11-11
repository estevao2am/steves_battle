import { Text } from '@components'
import { Box } from '../../../../components/Box/Box'
import { OnboardingPageItem } from './onboardingData'
import { ProgressIndicator } from '../../../../components/ProgressIndicator/ProgressIndicator'

type ContentProps = Omit<OnboardingPageItem, 'image'>

export function Content({ title, subtitle, total, index }: ContentProps) {
    return (
        <Box>
            <ProgressIndicator
                total={total}
                currentIndex={index}
                marginBottom="s24"
            />
            <Text preset="headingLarge">
                {title.map((text, _index) => (
                    <Text
                        key={_index}
                        preset="headingLarge"
                        color={
                            text.highlight
                                ? 'carrotSecondary'
                                : 'backgroundContrast'
                        }
                    >
                        {text.text}
                    </Text>
                ))}
            </Text>
            <Text marginTop="s16" preset="paragraphLarge">
                {subtitle}
            </Text>
        </Box>
    )
}
