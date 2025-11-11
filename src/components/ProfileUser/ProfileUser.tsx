import { Box, PressableBox, PressableBoxProps } from '../Box/Box'
import { Text } from '../Text/Text'
import { ProfileAvatar, ProfileAvatarProps } from '../ProfileAvatar/ProfileAvatar'
import { useNavigation } from '@react-navigation/native'
import { User } from '../../domain/User/userTypes'
import { GestureResponderEvent } from 'react-native'

type ProfileUserProps = {
  user: Pick<User, 'username' | 'profileUrl' | 'id'>;
avatarProps?:Omit <Partial<ProfileAvatarProps>, 'imageURL'>
RightComponent?:React.ReactElement;

} & PressableBoxProps;
export function ProfileUser({
  user,
  onPress,
  avatarProps,
  RightComponent,
  ...pressableBoxProps
  
}: ProfileUserProps) {
    const navigation = useNavigation()

  function handleOnPress(event: GestureResponderEvent) {
    if (onPress) {
      onPress(event);
    }
    navigation.navigate('ProfileScreen', { userId: user.id })
    }

    return (
      <PressableBox
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
      mb="s16"
      onPress={handleOnPress}
      {...pressableBoxProps}>
        <Box flexDirection='row' alignItems='center'>
      <ProfileAvatar {...avatarProps} imageURL={user.profileUrl} />
      <Text ml="s12" semiBold preset="paragraphMedium">
        {user.username}
      </Text>
      </Box>
      {RightComponent}
      
    </PressableBox>
    )
}
