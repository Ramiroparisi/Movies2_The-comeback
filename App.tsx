import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Movies 2: The comeback</Text>
      <Text style={styles.description} >Catálogo de películas y series, este consume datos en tiempo real desde una API externa(TMDB) y cuenta con gestión de favoritos y los almacena de forma persistente. Aún no cuenta con un backend, en su lugar se utiliza Zustand.</Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    fontSize: 24,
    fontWeight: 'bold'
  },
  description:{
    fontStyle: 'italic',
    lineHeight: 24,
    maxWidth: 350,
    textAlign: 'center'
  }
});
