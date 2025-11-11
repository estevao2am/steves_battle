import React from "react"
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import { SettingScreen } from "../screen/app/SettingScreen/SettingScreen"
import { AppTabBottomTabParamList, AppTabNavigator } from "./AppTabNavigator"
import { NavigatorScreenParams } from "@react-navigation/native"
import { PostCommentScreen } from "../screen/app/PostCommentScreen/PostCommentScreen"
import { ProfileScreen } from "../screen/app/MyProfileScreen/ProfileScreen"
import { SearchScreen } from '../screen/app/SearchScreen/SearchScreen';
import { PublishPostScreen} from "../screen/app/PublishPostScreen/PublishPostScreen"
import { CameraScreen } from "../screen/app/CameraScreen/CameraScreen"
import { DarkModeScreen } from '../screen/app/DarkModeScreen/DarkModeScreen';
// Rotas que o usuario tem acesso apos ter feito o login, appstack ou rotas do app, rotas privadas

export type AppStackParamList = {
   // HomeScreen: undefined,
   AppTabNavigator: NavigatorScreenParams<AppTabBottomTabParamList>
    SettingScreen:undefined,
        MyProfile : undefined
        SearchScreen:undefined,
    PostCommentScreen:{
        postId:number,
        postAuthorId:number,
    }
    ProfileScreen: {
        userId: number
    },
    PublishPostScreen:{
        imageUri: string
    },
    
     CameraScreen: undefined,

    DarkModeScreen: undefined

    

    
    
}

const Stack = createNativeStackNavigator<AppStackParamList>()

export function AppStack (){
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown:false,
                fullScreenGestureEnabled:true // funcionalidade de voltar com dedo
            }}
            initialRouteName="AppTabNavigator"
        >

            <Stack.Screen name="AppTabNavigator" component={AppTabNavigator}/>
            <Stack.Screen name="SettingScreen" component={SettingScreen}/>
            <Stack.Screen name ='PostCommentScreen' component={PostCommentScreen}/>
             <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
             <Stack.Screen name="SearchScreen" component={SearchScreen} />
                          <Stack.Screen name="DarkModeScreen" component={DarkModeScreen} />

             <Stack.Screen name="PublishPostScreen" component={PublishPostScreen} />
         <Stack.Screen name="CameraScreen" component={CameraScreen} />



        </Stack.Navigator>
    )
}
