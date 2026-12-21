import { View, ViewProps } from 'react-native'
import { Colors } from '../constants/Colors'
import { useTheme } from '../context/themeContext'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface ThemedViewProps extends ViewProps {
  safe?: boolean
}

const ThemedView = ({ style, safe = false, ...props }: ThemedViewProps) => {
  const { theme: themeName } = useTheme()
  const theme = Colors[themeName]
  const insets = useSafeAreaInsets()

  if (!safe) return (
    <View
      style={[{ backgroundColor: theme.screenBackground }, style]}
      {...props}
    />
  )

  return (
    <View
      style={[{
        backgroundColor: theme.screenBackground,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      },
      style]}
      {...props}
    />
  )
}

export default ThemedView