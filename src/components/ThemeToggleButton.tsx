import { Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from '../context/themeContext'
import { Colors } from '../constants/Colors'

const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Pressable
      onPress={toggleTheme}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'Modo claro' : 'Modo oscuro'}
      style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, paddingHorizontal: 8 })}
    >
      <Ionicons name={isDark ? 'sunny-outline' : 'moon-outline'} size={22} color={Colors[theme].title} />
    </Pressable>
  )
}

export default ThemeToggleButton
