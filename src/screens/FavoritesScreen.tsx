import { StyleSheet, FlatList, Pressable, ActivityIndicator, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useQueries } from '@tanstack/react-query'
import { Ionicons } from '@expo/vector-icons'
import ThemedText from '../components/ThemedText'
import ThemedView from '../components/ThemedView'
import MovieCard from '../components/MovieCard'
import { Colors } from '../constants/Colors'
import { RootStackParamList } from '../navigation/types'
import { fetchMovieDetails } from '../services/api'
import { useFavoritesStore } from '../store/useFavoritesMovies'
import { MovieDetails } from '../types/movie'

type Navigation = NativeStackNavigationProp<RootStackParamList>

const FavoritesScreen = () => {
  const navigation = useNavigation<Navigation>()
  const favorites = useFavoritesStore((s) => s.favorites)

  const results = useQueries({
    queries: favorites.map((id) => ({
      queryKey: ['movie', id],
      queryFn: () => fetchMovieDetails(id),
    })),
  })

  const movies = results
    .map((r) => r.data)
    .filter((movie): movie is MovieDetails => movie !== undefined)

  const isLoading = results.some((r) => r.isLoading)
  const isError = results.some((r) => r.isError)
  const isRefetching = results.some((r) => r.isRefetching)

  const refetchAll = () => results.forEach((r) => r.refetch())

  if (favorites.length === 0) {
    return (
      <ThemedView style={styles.centered} safe={true}>
        <Ionicons name="heart-outline" size={48} color={Colors.light.textSecondary} />
        <ThemedText title style={styles.vacioTitulo}>
          Todavía no tenés favoritos
        </ThemedText>
        <ThemedText style={styles.vacioTexto}>
          Tocá el corazón de una película para guardarla acá.
        </ThemedText>
        <Pressable
          onPress={() => navigation.navigate('Tabs', { screen: 'Home' })}
          style={({ pressed }) => [styles.boton, { opacity: pressed ? 0.7 : 1 }]}
        >
          <ThemedText style={styles.textoBoton}>Explorar películas</ThemedText>
        </Pressable>
      </ThemedView>
    )
  }

  if (isLoading && movies.length === 0) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.light.primaryButtonsAndTab} />
      </ThemedView>
    )
  }

  if (isError && movies.length === 0) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText title style={styles.errorTitulo}>
          No se pudieron cargar tus favoritos
        </ThemedText>
        <ThemedText style={styles.errorTexto}>
          Revisá tu conexión a internet e intentá de nuevo.
        </ThemedText>
        <Pressable
          onPress={refetchAll}
          style={({ pressed }) => [styles.boton, { opacity: pressed ? 0.7 : 1 }]}
        >
          <ThemedText style={styles.textoBoton}>Reintentar</ThemedText>
        </Pressable>
      </ThemedView>
    )
  }

  return (
    <ThemedView style={styles.container} safe={true}>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.lista}
        refreshing={isRefetching}
        onRefresh={refetchAll}
        ListHeaderComponent={
          <ThemedText title style={styles.encabezado}>
            Favoritos
          </ThemedText>
        }
        ListFooterComponent={
          isLoading ? (
            <ActivityIndicator color={Colors.light.primaryButtonsAndTab} style={styles.footer} />
          ) : undefined
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('Detail', { id: item.id })}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
          >
            <MovieCard movie={item} />
          </Pressable>
        )}
      />
    </ThemedView>
  )
}

export default FavoritesScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  lista: {
    padding: 16,
  },
  encabezado: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  vacioTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 12,
  },
  vacioTexto: {
    marginTop: 8,
    marginBottom: 20,
    textAlign: 'center',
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
  boton: {
    backgroundColor: Colors.light.primaryButtonsAndTab,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  textoBoton: {
    color: Colors.light.primaryTextOverButton,
    fontWeight: 'bold',
  },
  footer: {
    marginVertical: 16,
  },
})