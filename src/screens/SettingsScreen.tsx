import { Alert, Pressable, StyleSheet, View } from 'react-native'
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import { Colors } from '../constants/Colors'
import { ThemePreference, useTheme } from '../context/themeContext'
import { useFavoritesStore } from '../store/useFavoritesMovies'

const OPCIONES_TEMA: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'system', label: 'Sistema' },
]

const SettingsScreen = () => {
  const { theme, preference, setPreference } = useTheme()
  const colors = Colors[theme]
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
      <ThemedText title style={styles.seccion}>Tema</ThemedText>
      <ThemedView style={[styles.selector, { borderColor: colors.border, backgroundColor: colors.cardBackground }]}>
        {OPCIONES_TEMA.map((opcion) => {
          const activa = preference === opcion.value
          return (
            <Pressable
              key={opcion.value}
              onPress={() => setPreference(opcion.value)}
              accessibilityRole="radio"
              accessibilityState={{ selected: activa }}
              style={({ pressed }) => [
                styles.opcion,
                activa && { backgroundColor: colors.primaryButtonsAndTab },
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <ThemedText
                style={[
                  styles.textoOpcion,
                  { color: activa ? colors.primaryTextOverButton : colors.text },
                ]}
              >
                {opcion.label}
              </ThemedText>
            </Pressable>
          )
        })}
      </ThemedView>

      <ThemedText title style={[styles.seccion, styles.seccionSiguiente]}>Favoritos</ThemedText>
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
          { backgroundColor: colors.error },
          { opacity: favoritesCount === 0 ? 0.4 : pressed ? 0.7 : 1 },
        ]}
      >
        <ThemedText style={[styles.textoBoton, { color: colors.primaryTextOverButton }]}>Borrar favoritos</ThemedText>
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
  seccionSiguiente: {
    marginTop: 28,
  },
  selector: {
    flexDirection: 'row',
    marginTop: 10,
    borderWidth: 1,
    borderRadius: 10,
    padding: 4,
    gap: 4,
  },
  opcion: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoOpcion: {
    fontWeight: '600',
  },
  descripcion: {
    marginTop: 6,
    marginBottom: 16,
  },
  boton: {
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  textoBoton: {
    fontWeight: 'bold',
  },
})