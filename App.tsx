import { initializeStorage } from './src/services/storage/storage'

import { MMKVStorage } from './src/services/implementations/MMKVStorage'

import React, { useEffect } from 'react'
//import {Button} from './src/components/Button';
import { ThemeProvider } from '@shopify/restyle'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { darkTheme, theme } from './src/theme/theme'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Router } from './src/routes/Routes'
import { Toast } from './src/components/Toast/Toast'
import { ToastProvider } from './src/services/toast/Providers/ToastProvider'
import { AuthCredentialsProvider } from './src/services/authCredentials/Providers/AuthCredentialsProvider'

import { useAppColor } from './src/services/settings/useSettings'
import { useAppColorScheme } from './src/hooks/useAppColorScheme'
import { settingsService } from './src/services/settings/settingsService'

// Initializing the storage you can switch // alterei o repositorio
// Initializing the storage you can switch
initializeStorage(MMKVStorage)

const queryClient = new QueryClient()

function App(): React.JSX.Element {
    // hook que lida com a abertura e fechamento do app para lidar com o theme fala
    useAppColorScheme()

    // Dark mood pallet colors use
    const appColor = useAppColor()

    // StatusBar color alternace
    useEffect(() => {
        settingsService.handleStatusBar(appColor)
    }, [appColor])

    return (
        <AuthCredentialsProvider>
            <QueryClientProvider client={queryClient}>
                <SafeAreaProvider>
                    <ThemeProvider
                        theme={appColor === 'dark' ? darkTheme : theme}
                    >
                        <ToastProvider>
                            <Router />
                            <Toast />
                        </ToastProvider>
                    </ThemeProvider>
                </SafeAreaProvider>
            </QueryClientProvider>
        </AuthCredentialsProvider>
    )
}

export default App
