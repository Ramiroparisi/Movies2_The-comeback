import { createNativeStackNavigator } from '@react-navigation/native-stack'
import TabNavigator from './TabNavigator'
import DetailScreen from '../screens/DetailScreen'
import { RootStackParamList } from './types'
import ThemeToggleButton from '../components/ThemeToggleButton'

const Stack = createNativeStackNavigator<RootStackParamList>()

const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerRight: () => <ThemeToggleButton /> }}>
      <Stack.Screen
        name="Tabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: 'Detalle' }}
      />
    </Stack.Navigator>
  )
}

export default RootNavigator