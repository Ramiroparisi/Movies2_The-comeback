import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'
import HomeScreen from '../screens/HomeScreen'
import SettingsScreen from '../screens/SettingsScreen'
import { Colors } from '../constants/Colors'
import { TabParamList } from './types'
import FavoritesScreen from '../screens/FavoritesScreen'
import ThemeToggleButton from '../components/ThemeToggleButton'
import { useTheme } from '../context/themeContext'

const Tab = createBottomTabNavigator<TabParamList>()

const TabNavigator = () => {
  const { theme } = useTheme()
  const colors = Colors[theme]

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primaryButtonsAndTab,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.cardBackground },
        headerRight: () => <ThemeToggleButton />,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          title: 'Favoritos',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="star-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Ajustes',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  )
}

export default TabNavigator