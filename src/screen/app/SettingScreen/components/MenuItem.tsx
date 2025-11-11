import { Text } from "@components";
import { PressableBox } from "../../../../components/Box/Box";
import { Icon } from "../../../../components/Icon/Icon";





export type MenuItemProps = {
    label: string;
    onPress: () => void;
}

export function MenuItem({ label, onPress }: MenuItemProps) {
    return (
        <PressableBox 
        onPress={onPress}
        flexDirection="row"
        justifyContent="space-between"
        alignItems="center" 
        paddingVertical="s16"       >
            <Text semiBold>{label}</Text>
            <Icon name="chevronRight"/>
        </PressableBox>
    )
}