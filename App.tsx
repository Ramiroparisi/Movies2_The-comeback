import { DarkTheme, DefaultTheme, NavigationContainer, Theme as NavTheme } from '@react-navigation/native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import RootNavigator from './src/navigation/RootNavigator'
import { ThemeProvider, useTheme } from './src/context/themeContext'
import { Colors } from './src/constants/Colors'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry:1,
    }
  }
})

const ThemedNavigation = () => {
  const { theme } = useTheme()
  const colors = Colors[theme]
  const base = theme === 'dark' ? DarkTheme : DefaultTheme


  const navTheme: NavTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primaryButtonsAndTab,
      background: colors.screenBackground,
      card: colors.cardBackground,
      text: colors.title,
      border: colors.border,
    },
  }

  return (
    <NavigationContainer theme={navTheme}>
      <RootNavigator />
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
    </NavigationContainer>
  )
}

export default function App() {
  return (
  <QueryClientProvider client={queryClient}>
    <SafeAreaProvider>
      <ThemeProvider>
        <ThemedNavigation />
      </ThemeProvider>
    </SafeAreaProvider>
  </QueryClientProvider>
  )
}
