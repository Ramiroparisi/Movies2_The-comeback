import { Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useFavoritesStore } from '../store/useFavoritesMovies'
import { Colors } from '../constants/Colors'
import { useTheme } from '../context/themeContext'

interface FavoriteButtonProps {
  movieId: number
  size?: number
}

const FavoriteButton = ({ movieId, size = 24 }: FavoriteButtonProps) => {
  const { theme } = useTheme()
  const colors = Colors[theme]
  const isFavorite = useFavoritesStore((s) => s.favorites.includes(movieId))
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite)

  return (
    <Pressable
      onPress={() => toggleFavorite(movieId)}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
    >
      <Ionicons
        name={isFavorite ? 'heart' : 'heart-outline'}
        size={size}
        color={isFavorite ? colors.primaryButtonsAndTab : colors.textSecondary}
      />
    </Pressable>
  )
}

export default FavoriteButton