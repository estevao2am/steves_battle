import { images } from '@assets'
import { Dimensions, Image } from 'react-native'
import { OnboardingPageItem } from './onboardingData'
import { useAppColor } from '../../../../services/settings/useSettings'
import { Header } from '../../../app/NewPostScreen/components/Header'

const SCREEN_WIDTH = Dimensions.get('screen').width

type ImageHeaderProps = {
    image: OnboardingPageItem['image']
}

export function ImageHeader({ image }: ImageHeaderProps) {
    const appColor = useAppColor() // hook que contem o tema atual

    const source = appColor === 'light' ? image.light : image.dark

    return (
        <Image source={source} style={{ width: SCREEN_WIDTH, height: '90%' }} />
    )
}
