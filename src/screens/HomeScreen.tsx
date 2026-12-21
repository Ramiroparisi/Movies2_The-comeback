import { StyleSheet, FlatList, Pressable, ActivityIndicator, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useQuery } from '@tanstack/react-query'
import ThemedText from '../components/ThemedText'
import ThemedView from '../components/ThemedView'
import MovieCard from '../components/MovieCard'
import { Colors } from '../constants/Colors'
import { useTheme } from '../context/themeContext'
import { RootStackParamList } from '../navigation/types'
import { fetchMovies } from '../services/api'

type Navigation = NativeStackNavigationProp<RootStackParamList>

const HomeScreen = () => {
  const navigation = useNavigation<Navigation>()
  const { theme } = useTheme()
  const colors = Colors[theme]

  const { data: movies, isLoading, isError, refetch, isRefetching } = useQuery({
    queryKey: ['movies'],
    queryFn: () => fetchMovies(),
  })

  if (isLoading) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primaryButtonsAndTab} />
      </ThemedView>
    )
  }

  if (isError) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText title style={styles.errorTitulo}>
          No se pudieron cargar las películas
        </ThemedText>
        <ThemedText style={styles.errorTexto}>
          Revisá tu conexión a internet e intentá de nuevo.
        </ThemedText>
        <Pressable
          onPress={() => refetch()}
          style={({ pressed }) => [styles.botonReintentar, { backgroundColor: colors.primaryButtonsAndTab, opacity: pressed ? 0.7 : 1 }]}
        >
          <ThemedText style={[styles.retryText, { color: colors.primaryTextOverButton }]}>Reintentar</ThemedText>
        </Pressable>
      </ThemedView>
    )
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={movies ?? []}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.lista}
        refreshing={isRefetching}
        onRefresh={refetch}
        ListHeaderComponent={
          <ThemedText title style={styles.encabezado}>
            Catálogo
          </ThemedText>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <ThemedText>No hay películas para mostrar.</ThemedText>
          </View>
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
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryText: {
    fontWeight: 'bold',
  },
  empty: {
    paddingVertical: 40,
    alignItems: 'center',
  },

})