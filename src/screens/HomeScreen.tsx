import { StyleSheet, FlatList, Pressable, ActivityIndicator } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import ThemedText from '../components/ThemedText'
import ThemedView from '../components/ThemedView'
import MovieCard from '../components/MovieCard'
import { Colors } from '../constants/Colors'

// import { peliculasMock } from '../constants/mockMovies'
import { RootStackParamList } from '../navigation/types'
import { fetchMovies } from '../services/api'
import useFetch from '../services/useFetch'


type Navigation = NativeStackNavigationProp<RootStackParamList>

const HomeScreen = () => {
  const navigation = useNavigation<Navigation>()

  const { 
    data: movies, 
    loading, 
    error, 
    refetch 
  } = useFetch(() => fetchMovies())

  if (loading && !movies) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.light.primaryButtonsAndTab} />
      </ThemedView>
    )
  }

  if (error) {
    return(
      <ThemedView style={styles.centered}>
        <ThemedText title style={styles.errorTitulo}>
          No se pudieron cargar las películas
        </ThemedText>
        <ThemedText style={styles.errorTexto}>
          Revisá tu conexión.
        </ThemedText>
        <Pressable
          onPress={refetch}
          style={({ pressed }) => [styles.botonReintentar, { opacity: pressed ? 0.7 : 1 }]}
        >
          <ThemedText style={styles.botonReintentar}>Reintentar</ThemedText>
        </Pressable>
      </ThemedView>
    )
  }

  return (
    <ThemedView style={styles.container} safe={true}>
      <FlatList
        data={movies ?? []}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <ThemedText title style={styles.encabezado}>
            Catálogo
          </ThemedText>
        }
        ListEmptyComponent={
          <ThemedView style={styles.empty}>
            <ThemedText>No hay películas para mostrar.</ThemedText>
          </ThemedView>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('Detail', {
               id: item.id 
              })}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
          >
            <MovieCard movie={item} />
          </Pressable>
        )}
      />
    </ThemedView>
  )
}

export default HomeScreen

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
  centered:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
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
    backgroundColor: Colors.light.primaryButtonsAndTab,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryText: {
    color: Colors.light.primaryTextOverButton,
    fontWeight: 'bold',
  },
  empty: {
    paddingVertical: 40,
    alignItems: 'center',
  },

})