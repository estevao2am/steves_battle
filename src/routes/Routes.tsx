import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { AuthStack } from './AuthStack'
import { ActivityIndicator } from '../components/ActivityIndicator/ActivityIndicator'
import { Box } from '../components/Box/Box'
import { OnboardingStack } from './OnboardingStack'
import { Stacks, useRouter } from './useRouter'
import { AppStack } from './AppStack'

function LoadingScreen() {
    return (
        <Box
            flex={1}
            backgroundColor="background"
            justifyContent="center"
            alignItems="center"
        >
            <ActivityIndicator size="large" color="primary" />
        </Box>
    )
}

const stacks: Record<Stacks, React.ReactElement> = {
    Loading: <LoadingScreen />,
    Auth: <AuthStack />,
    App: <AppStack />,
    Onboarding: <OnboardingStack />,
}

export function Router() {
    const stack = useRouter()
    const Stack = stacks[stack]

    return <NavigationContainer>{Stack}</NavigationContainer>
}
