import { StyleSheet, Text, View } from 'react-native'
import ThemedText from './ThemedText'
import { Colors } from '../constants/Colors'
import { useTheme } from '../context/themeContext'
import { Movie } from '../types/movie'
import FavoriteButton from './FavoriteButton'
import ThemedView from './ThemedView'

interface MovieCardProps {
  movie: Movie
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const { theme } = useTheme()
  const colors = Colors[theme]
  const year = movie.release_date ? movie.release_date.split('-')[0] : 'Sin fecha'

  return (
    <ThemedView style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
      <ThemedView style={[styles.fila, { backgroundColor: colors.cardBackground }]}>
        <ThemedView style={[styles.info, { backgroundColor: colors.cardBackground }]}>
          <ThemedText title style={styles.tituloEstilo}>
            {movie.title}
          </ThemedText>

          <ThemedText style={styles.ratingEstilo}>
            {year} · <Text style={{ color: colors.ratingStar }}>★</Text> {movie.vote_average.toFixed(1)}
          </ThemedText>
        </ThemedView>

        <FavoriteButton movieId={movie.id} />
      </ThemedView>
        
      <ThemedText style={styles.desc} numberOfLines={2}>
        {movie.overview || 'Sin resumen disponible.'}
      </ThemedText>

    </ThemedView>
  )
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  tituloEstilo: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  ratingEstilo: {
    fontSize: 13,
    marginTop: 2,
    marginBottom: 6,
  },
  desc: {
    fontSize: 14,
    lineHeight: 20,
  },
  fila: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: 12,
},
info: {
  flex: 1,
},
})

export default MovieCard