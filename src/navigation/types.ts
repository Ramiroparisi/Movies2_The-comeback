import { NavigatorScreenParams } from '@react-navigation/native'

export type TabParamList = {
  Home: undefined
  Favorites: undefined
  Settings: undefined
}

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>
  Detail: { id: number }
}