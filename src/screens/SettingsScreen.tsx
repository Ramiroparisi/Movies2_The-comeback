import { Alert, Pressable, StyleSheet } from 'react-native'
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import { Colors } from '../constants/Colors'
import { useFavoritesStore } from '../store/useFavoritesMovies'

const SettingsScreen = () => {
  const favoritesCount = useFavoritesStore((s) => s.favorites.length)
  const clearFavorites = useFavoritesStore((s) => s.clearFavorites)

  const confirmarBorrado = () => {
    Alert.alert(
      'Borrar favoritos',
      `¿Seguro que querés borrar tus ${favoritesCount} favoritos? Esta acción no se puede deshacer.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Borrar', style: 'destructive', onPress: clearFavorites },
      ]
    )
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText title style={styles.seccion}>Favoritos</ThemedText>
      <ThemedText style={styles.descripcion}>
        {favoritesCount === 0
          ? 'No tenés películas en favoritos.'
          : `Tenés ${favoritesCount} ${favoritesCount === 1 ? 'película' : 'películas'} en favoritos.`}
      </ThemedText>

      <Pressable
        onPress={confirmarBorrado}
        disabled={favoritesCount === 0}
        style={({ pressed }) => [
          styles.boton,
          { opacity: favoritesCount === 0 ? 0.4 : pressed ? 0.7 : 1 },
        ]}
      >
        <ThemedText style={styles.textoBoton}>Borrar favoritos</ThemedText>
      </Pressable>
    </ThemedView>
  )
}

export default SettingsScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  seccion: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  descripcion: {
    marginTop: 6,
    marginBottom: 16,
  },
  boton: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.light.error,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  textoBoton: {
    color: Colors.light.primaryTextOverButton,
    fontWeight: 'bold',
  },
})