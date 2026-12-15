Explicar:

1. a. Qué es una promesa?

Representa la finalización de una operación, puede ser que lo que se envíe sea un objeto que es generado por un "productor" para que lo reciba un "consumidor". El productor promete enviar un objeto que puede ser desconocido para el consumidor, este se envía de manera asíncrona, por lo que el consumidor puede estar desarrollando otras tareas hasta que le llega este objeto prometido y lo utiliza en algún proceso, tarea o lugar que tenga preestablecido. Ejemplo:

```
const buscarUsuario = (id) =>{
  return new Promise ((resolve, reject) =>{
    setTimeout (()=>{
      if (id === 1){
        resolve({id:1, nombre: "Lucía"});
      } else {
        reject(new Error("Usuario no encontrado"));
      }
    }, 1000);
  });
};
```

```
buscarUsuario(1)
  .then((usuario) => {
    console.log("Usuario:", usuario.nombre);
    return usuario.id;
  })
  .then((id) => {
    console.log("Procesando ID:", id);
  })
  .catch((error) => {
    console.error("Error:", error.message);
  });
```

b. Qué hace await?
El ejemplo anterior lo hice con .then para ahora explicar que await es otra notación que es más frecuentada a la hora de hacer promesas.

Lo que hace await es decirle a javascript que suspenda la ejecución de la función hasta que la promesa se resuelva, y luego la reanuda con el resultado de dicha promesa. Por lo que se pueden seguir ejecutando otras tareas mientras tanto. Un ejemplo de esto es cuando se registra una venta en un e-commerce:

```
async function realizarCompra(usuarioId, productoId, cantidad) {
  try {
    console.log("1. Verificando disponibilidad...");
    const infoProducto = await verificarStock(productoId, cantidad);
    const total = infoProducto.precioUnitario * cantidad;

    console.log(`2. Stock confirmado. Procesando pago por $${total}...`);

    const pago = await procesarPago(usuarioId, total);

    console.log(`3. Pago aprobado (${pago.transaccionId}). Generando envío...`);

    const envio = await generarEnvio(usuarioId, pago.transaccionId);

    return {
      exito: true,
      mensaje: "Compra realizada con éxito",
      datos: {
        transaccion: pago.transaccionId,
        seguimiento: envio.codigoSeguimiento
      }
    };

  } catch (error) {...
  } finally{
    ...
  }}
```

2. Qué es un componente?
   Prâcticamente todo en react está hecho con componentes. Son una pieza de la interfaz de usuario, cada una tiene una estêtica y lógica. Pueden ser desde views, inputs, botones hasta una pantalla entera. Lo relaciono con las etiquetas html.
   Este es un ejemplo de un botón personalizado que hice en shelfie_mobile_app, este permite pasar diversas propiedades que no están declaradas, por lo que ofrece libertad para sumar las que se quieran luego al aplicarlo en una screen:

```
import { Pressable, StyleSheet } from 'react-native'
import { Colors } from '../constants/Colors'

function ThemedButton({ style, ...props }) {

  return (
    <Pressable
      style={({ pressed }) => [styles.btn, pressed && styles.pressed, style]}
      {...props}
    />
  )
}
const styles = StyleSheet.create({
  btn: {
    backgroundColor: Colors.primary,
    padding: 18,
    borderRadius: 6,
    marginVertical: 10
  },
  pressed: {
    opacity: 0.5
  },
})

export default ThemedButton
```

3. Qué son las props?
   Son los valores o datos que se pasan de un componente padrea a un componente hijo para personalizar este componente. Volviendo a el ejemplo anterior:

```
Componente padre: ThemedButton.jsx:
import { Pressable, StyleSheet } from 'react-native'
import { Colors } from '../constants/Colors'

function ThemedButton({ style, ...props }) {

  return (
    <Pressable
      style={({ pressed }) => [styles.btn, pressed && styles.pressed, style]}
      {...props}
    />
  )
}
const styles = StyleSheet.create({
  btn: {
    backgroundColor: Colors.primary,
    padding: 18,
    borderRadius: 6,
    marginVertical: 10
  },
  pressed: {
    opacity: 0.5
  },
})

Componente hijo que se encuentra en una pantalla de login:
login.jsx:
imports...
import ThemedText from '../../components/ThemedText'

const Login =()=>{
  ...


  const handleSubmit = async () =>{
    ...
  }

  try {
    ...
  } catch (error){
    ...
  }
}

return(
  ...
    <ThemedButton onPress={handleSubmit}>
      <Text style={{ color: '#f2f2f2' }}>Login<Text>
    </ThemedButton>
  ...
)

export default Login

const styles = StyleSheet.create({
  ... acá podría crear una clase para personalizar al botón concretamente en esta pantalla, ya que themedButton tiene como parámetro (style, ...props)
})
```

4. Qué hace useState?
   Es una variable que almacena un estado. Recibe un valor inicial que puede ser de cualquier tipo (incluido un objeto o función). Este devuelve 2 cosas: 1 array con el estado actual y la función set para cambiar este estado cuando yo decida decretarlo más adelante. Luego llamo al set para que react guarde el nuevo valor y que ejecute nuevamente el componente.

Este ejemplo también es de shelfie, de la parte del login, donde con useState seteo un error en 0 y cambio el estado en caso de que haya uno:

```
const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState()

  const { user, login } = useUser()

  const handleSubmit = async () => {
    setError(null)

    try {
      await login(email, password)
    } catch (error) {
      setError(error.message)
    }
  }
```

5. Cuándo corre un useEffect?
   Primero, quiero definir qué es o qué hace: Es un hook que permite sincronizar a un componente con otros componentes o sistemas externos.

Corre después de que el componente donde está declarado se renderiza. También, depende de el array de dependencias para saber cuántas veces se renderiza.

Este ejemplo es de una pantalla donde se muestran los detalles de un libro que seleccioné en otra pantalla.

Acá se encuentra la función fetchBookById que hice en un controlador llamado BooksContext, que luego le paso a un archivo llamado usebooks donde tengo una lo que hace la función useBooks() es usar useContext(BooksContext), este useContext es un hook que permite a un componente leer y usar los datos de un contexto sin tener que pasar props manialmente nivel por nivel.

Así que en la `const { fetchBookById, deleteBook } = useBooks()` lo que hago es traer ese contexto y pasarle la función fetchBookById que me trae un objeto con todas las propiedades del mismo (incluyendo que tuvo que pasar por las propiedades de la bdd para ir a buscarlo). Luego lo guardo en bookData con un await que espera que fetchBookById(id) me traiga ese objeto, para luego setear el useState con los datos de el libro.

Una vez que se renderiza el componente, se ejecuta este useEffect que trae el libro y lo muestra en los componentes que creé (campos que muestran los datos de el libro), si no se encontró el libro muestro una pantalla de carga hasta que se encuentre el mismo:

```
const BookDetails = () => {
  const [book, setBook] = useState(null)

  const { id } = useLocalSearchParams()
  const { fetchBookById, deleteBook } = useBooks()
  const router = useRouter()

  const handleDelete = async () => {
    await deleteBook(id)
    setBook(null)
    router.replace('/books')
  }

  useEffect(() => {
    async function loadBook() {
      const bookData = await fetchBookById(id)
      setBook(bookData)
    }

    loadBook()

    return () => setBook(null)
  }, [id])

  if (!book) {
    return (
      <ThemedView safe={true} style={styles.container}>
        <ThemedLoader />
      </ThemedView>
    )
  }

  return(
    ...
  )

  export default BookDetails

const styles = StyleSheet.create({
  container:...,
  ...
})
```
