import { StyleSheet, FlatList, Pressable } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import ThemedText from '../components/ThemedText'
import ThemedView from '../components/ThemedView'
import MovieCard from '../components/MovieCard'
import { peliculasMock } from '../constants/mockMovies'
import { RootStackParamList } from '../navigation/types'

type Navigation = NativeStackNavigationProp<RootStackParamList>

const HomeScreen = () => {
  const navigation = useNavigation<Navigation>()

  return (
    <ThemedView style={styles.container} safe={true}>
      <FlatList
        data={peliculasMock}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <ThemedText title style={styles.encabezado}>
            Catálogo
          </ThemedText>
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
})