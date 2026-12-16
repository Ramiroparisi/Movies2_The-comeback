import { StyleSheet, Text, View } from 'react-native'
import ThemedText from './ThemedText'
import { Colors } from '../constants/Colors'
import { Movie } from '../types/movie'

interface MovieCardProps {
  movie: Movie
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const year = movie.anioEstreno

  return (
    <View style={styles.card}>
      <ThemedText title style={styles.tituloEstilo}>
        {movie.titulo}
      </ThemedText>

      <ThemedText style={styles.ratingEstilo}>
        {year} · <Text style={styles.star}>★</Text> {movie.rating.toFixed(1)}
      </ThemedText>

      <ThemedText style={styles.desc} numberOfLines={2}>
        {movie.descripcion}
      </ThemedText>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.light.cardBackground,
    borderWidth: 1,
    borderColor: Colors.light.border,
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
  star: {
    color: Colors.light.ratingStar,
  },
  desc: {
    fontSize: 14,
    lineHeight: 20,
  },
})

export default MovieCard