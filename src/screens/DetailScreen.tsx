import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import { Colors } from '../constants/Colors'
import { peliculasMock } from '../constants/mockMovies'
import { RootStackParamList } from '../navigation/types'

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>

const DetailScreen = ({ route }: Props) => {
  const { id } = route.params
  const movie = peliculasMock.find((m) => m.id === id)

  if (!movie) {
    return (
      <ThemedView style={styles.centrar}>
        <ThemedText>Película no encontrada</ThemedText>
      </ThemedView>
    )
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contenido}>
        <ThemedText title style={styles.tituloEstilo}>
          {movie.titulo}
        </ThemedText>
        <ThemedText style={styles.anioEstilo}>{movie.anioEstreno}</ThemedText>

        <View style={styles.ratingInsignia}>
          <ThemedText title style={styles.ratingTexto}>
            <Text style={styles.estrella}>★</Text> {movie.rating.toFixed(1)} / 10
          </ThemedText>
        </View>

        <ThemedText title style={styles.tituloDeSeccion}>Resumen</ThemedText>
        <ThemedText title style={styles.cuerpoSeccion}>{movie.descripcion}</ThemedText>

        <ThemedText title style={styles.tituloDeSeccion}>Dirección</ThemedText>
        <ThemedText style={styles.cuerpoSeccion}>{movie.directores.join(', ')}</ThemedText>

        <ThemedText title style={styles.tituloDeSeccion}>Protagonistas</ThemedText>
        <ThemedText style={styles.cuerpoSeccion}>{movie.protagonistas.join(', ')}</ThemedText>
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
  },
  contenido: {
    padding: 16,
  },
  tituloEstilo: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  anioEstilo: {
    fontSize: 13,
    marginTop: 4,
    marginBottom: 14,
  },
  ratingInsignia: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.light.cardBackground,
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  ratingTexto: {
    fontSize: 13,
  },
  estrella: {
    color: Colors.light.ratingStar,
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
})