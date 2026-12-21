import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import { Colors } from '../constants/Colors'
import { useTheme } from '../context/themeContext'
import { RootStackParamList } from '../navigation/types'
import { fetchMovieDetails } from '../services/api'
import { useQuery } from '@tanstack/react-query'
import FavoriteButton from '../components/FavoriteButton'

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>

const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'

const DetailScreen = ({ route }: Props) => {
  const { id } = route.params
  const { theme } = useTheme()
  const colors = Colors[theme]
  const { data: movie, isLoading, isError, refetch } = useQuery({
    queryKey: ['movie', id],
    queryFn: () => fetchMovieDetails(id),
  })

  if (isLoading) {
    return (
      <ThemedView style={styles.centrar}>
        <ActivityIndicator size="large" color={colors.primaryButtonsAndTab} />
      </ThemedView>
    )
  }

  if (isError || !movie) {
    return (
      <ThemedView style={styles.centrar}>
        <ThemedText title style={styles.errorTitulo}>
          No se pudo cargar la película
        </ThemedText>
        <ThemedText style={styles.errorTexto}>
          Revisá tu conexión a internet e intentá de nuevo.
        </ThemedText>
        <Pressable
          onPress={() => refetch()}
          style={({ pressed }) => [styles.botonReintentar, { backgroundColor: colors.primaryButtonsAndTab, opacity: pressed ? 0.7 : 1 }]}
        >
          <ThemedText style={[styles.textoBoton, { color: colors.primaryTextOverButton }]}>Reintentar</ThemedText>
        </Pressable>
      </ThemedView>
    )
  }

  const anio = movie.release_date ? movie.release_date.split('-')[0] : 'Sin fecha'
  const generos = movie.genres.map((g) => g.name).join(' · ')

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contenido}>
        {movie.poster_path && (
          <Image
            source={{ uri: `${IMAGE_URL}${movie.poster_path}` }}
            style={styles.poster}
            resizeMode="cover"
          />
        )}
        <ThemedView style={styles.filaTitulo}>
          <ThemedText title style={[styles.tituloEstilo, styles.tituloFlex]}>
            {movie.title}
          </ThemedText>
          <FavoriteButton movieId={movie.id} size={30} />
        </ThemedView>
        <ThemedText style={styles.anioEstilo}>
          {anio}
          {movie.runtime ? ` · ${movie.runtime} min` : ''}
        </ThemedText>

        <View style={[styles.ratingInsignia, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
          <ThemedText title style={styles.ratingTexto}>
            <Text style={{ color: colors.ratingStar }}>★</Text> {movie.vote_average.toFixed(1)} / 10
          </ThemedText>
        </View>

        {movie.tagline ? (
          <ThemedText style={styles.tagline}>"{movie.tagline}"</ThemedText>
        ) : null}

        <ThemedText title style={styles.tituloDeSeccion}>Resumen</ThemedText>
        <ThemedText title style={styles.cuerpoSeccion}>
          {movie.overview || 'Sin resumen disponible.'}
        </ThemedText>

        {generos ? (
          <>
            <ThemedText title style={styles.tituloDeSeccion}>Géneros</ThemedText>
            <ThemedText style={styles.cuerpoSeccion}>{generos}</ThemedText>
          </>
        ) : null}
      </ScrollView>
    </ThemedView>
  )
}

export default DetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centrar: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  contenido: {
    padding: 16,
  },
  poster: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: 12,
    marginBottom: 16,
  },
  tituloEstilo: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  filaTitulo: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
  },
  tituloFlex: {
  flex: 1,
},
  anioEstilo: {
    fontSize: 13,
    marginTop: 4,
    marginBottom: 14,
  },
  ratingInsignia: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  ratingTexto: {
    fontSize: 13,
  },
  tagline: {
    fontStyle: 'italic',
    marginTop: 14,
  },
  tituloDeSeccion: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 6,
  },
  cuerpoSeccion: {
    fontSize: 15,
    lineHeight: 22,
  },
  errorTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  errorTexto: {
    marginTop: 8,
    marginBottom: 20,
    textAlign: 'center',
  },
  botonReintentar: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  textoBoton: {
    fontWeight: 'bold',
  },
})