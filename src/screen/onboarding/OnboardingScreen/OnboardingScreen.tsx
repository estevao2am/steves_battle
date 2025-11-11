import React, { useState } from 'react'

import { Box } from '../../../components/Box/Box'
import { OnboardingPage } from './components/OnboardingPage'
import { OnboardingScreenProps } from '../../../routes/navigationType'
import { FlatList, ListRenderItemInfo } from 'react-native'
import {
    OnboardingPageItem,
    onboardingPages,
} from './components/onboardingData'
import { useSettingsService } from '../../../services/settings/useSettings'

export function OnboardingScreen({}: OnboardingScreenProps<'OnboardingScreen'>) {
    const [pageIndex, setPageIndex] = useState(0)
    const flatListRef = React.useRef<FlatList<OnboardingPageItem>>(null)

    const { finishOnboarding } = useSettingsService()

    function onPressNext() {
        const isLastPage = pageIndex === onboardingPages.length - 1
        if (isLastPage) {
            finishOnboarding()
        } else {
            const nextIndex = pageIndex + 1
            flatListRef.current?.scrollToIndex({
                index: nextIndex,
                animated: true,
            })
            setPageIndex(nextIndex)
        }
    }

    function renderItem({ item }: ListRenderItemInfo<OnboardingPageItem>) {
        return (
            <OnboardingPage
                pageItem={item}
                onPressNext={onPressNext}
                onPressSkip={finishOnboarding}
            />
        )
    }
    return (
        <Box flex={1} backgroundColor="background">
            <FlatList
                ref={flatListRef}
                scrollEnabled={false}
                horizontal
                renderItem={renderItem}
                data={onboardingPages}
                showsHorizontalScrollIndicator={false}
            />
        </Box>
    )
}
