En types.md:

import { NavigatorScreenParams } from '@react-navigation/native'

export type TabParamList = {
Home: undefined
Settings: undefined
}

export type RootStackParamList = {
Tabs: NavigatorScreenParams<TabParamList>
Detail: { id: number }
}

Esta función es para tipar los parámetros de cada pantalla. Cuando navego, le paso datos a la screen de destino.
Si no lo tipeo, podría estar pasando mal los parámetros y typescript ni se entera.
Así que acá declaro lo que recibe cada pantalla:
Le paso este tipo a los navegadores: createNativeStackNavigator<RootStackParamList>()
Lo uso en quién navega: useNavigation<NativeStackNavigationProp<RootStackParamList>>()
Lo uso en quién recibe: type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>
