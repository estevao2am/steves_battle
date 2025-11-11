import { useEffect, useState } from "react";
import { AppState } from "react-native";



// para ver se o app esta em foreground ou background // mininmizado ou nao
export function useAppState() {
    const [appState, setAppState] = useState(AppState.currentState)

    useEffect(()=>  {
        const eventSubscription = AppState.addEventListener('change', state => {
            setAppState(state)
        })

        return eventSubscription.remove

    }, [])
    return appState
}