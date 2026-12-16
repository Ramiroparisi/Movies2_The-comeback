## Tipar los parámetros de cada pantalla

En types.md:

import { NavigatorScreenParams } from '@react-navigation/native'

export type TabParamList = {
Home: undefined
Settings: undefined
}

export type RootStackParamList = {
Tabs: NavigatorScreenParams<TabParamList>
Detail: { id: number }
}

Esta función es para tipar los parámetros de cada pantalla. Cuando navego, le paso datos a la screen de destino.
Si no lo tipeo, podría estar pasando mal los parámetros y typescript ni se entera.
Así que acá declaro lo que recibe cada pantalla:
Le paso este tipo a los navegadores: createNativeStackNavigator<RootStackParamList>()
Lo uso en quién navega: useNavigation<NativeStackNavigationProp<RootStackParamList>>()
Lo uso en quién recibe: type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>

## TanStack Query

Me ayuda teniendo muchos datos, como estados, por defecto. Loading, error, status. Los datos son el retorno más importante de useQuery.

Así que en vez de llamar. Query a una const, la declaro como {data} con esto le indicamos qué es lo que queremos.

Puedo pasar un {data, isFetching, refetch} para luego agregarle a un botón la función refetch() a la propiedad onClick. El isFetching lo agrego a una view para que cada vez que se esté cargando aparezca el indicador de carga.

isFetching -> se usa siempre que la función de la consulta se está ejecutando.
isPending -> se usa cuando no hay datos en caché.
isLoading -> se usa cuando se ejecuta por primera vez.

Todo se organiza en un solo hook, que es useQuery. No necesito hacer useState por cada estado como Loading, error, etc.

## Respuestas de la API con sus tipos de TypeScript. No hay ningún any

response.json() devuelve Promise<any>, porque TypeScript no puede saber qué va a mandar un servidor. En api.ts guardo ese resultado en una variable tipada (const data: MoviesResponse = ...), y desde ahí todo está tipado: fetchMovies devuelve Promise<Movie[]> y fetchMovieDetails devuelve Promise<MovieDetails>.

useQuery hereda los tipos: queryFn devuelve Promise<MovieDetails>, el data de useQuery es MovieDetails | undefined . TypeScript obliga a revisar !movie antes de usarlo.
