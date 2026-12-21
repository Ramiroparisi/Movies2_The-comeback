# Hitos

## Hito 0

[x] Un archivo NOTAS.md (lo subís al repo en el hito 1) que explica con tus palabras, sin IA: qué es una promesa, qué hace await, qué es un componente, qué son las props, qué hace useState y cuándo corre un useEffect.

[x] Cada explicación tiene un ejemplo de código corto, escrito por vos.

## Hito 1

[x] La app abre en el emulador y muestra su nombre y una frase sobre de qué se trata.

[x] Si cambiás un texto y guardás, el cambio aparece solo en el emulador.

[x] El repo es público y el README dice qué es la app y cómo correrla desde cero.

[x] NOTAS.md del hito 0 está en el repo.

## Hito 2

[x] Hay tabs abajo con Inicio y Ajustes.

[x] Tocar un ítem abre su Detalle, que recibe el id por parámetro de navegación y muestra sus datos.

[x] El botón atrás, el de la pantalla y el de Android, vuelve a la lista.

[x] La lista usa FlatList, no un map adentro de un ScrollView.

[x] Los parámetros de cada pantalla están tipados con TypeScript.

## Hito 3

[x] La lista de Inicio viene de la API.

[x] El Detalle pide su propio dato por id: no recibe el objeto entero por parámetro.

[x] Mientras carga, se ve un indicador de carga.

[x] Si falla (probalo cortando internet en el emulador), se ve un mensaje y un botón "Reintentar" que funciona.

[x] Si la API devuelve una lista vacía, se ve un mensaje que lo dice.

[] Deslizar la lista hacia abajo la actualiza.

[x] Las respuestas de la API tienen sus tipos de TypeScript. No hay ningún any.

## Hito 4

[x] Marcar un favorito en el Detalle se ve al instante en Inicio y en Favoritos, sin recargar nada.

[x] Se puede desmarcar desde cualquiera de las tres pantallas.

[x] Si no hay favoritos, la tab muestra un mensaje que invita a agregar.

[x] Ningún componente recibe los favoritos por props solo para pasárselos a un hijo.

[x] En la PR, explicá con tus palabras por qué no alcanzaba con useState.

## Hito 5

[x] Marcás favoritos, cerrás la app del todo (deslizándola en recientes), la abrís y siguen ahí.

[x] Al abrir la app no se ve un instante de "no hay favoritos" antes de que carguen los guardados.

[x] En Ajustes hay un botón "Borrar favoritos" que pide confirmación antes de borrar.

[x] En la PR, contá qué pasaría si lo guardado tiene una forma vieja (por ejemplo, después de cambiar la store). No hace falta resolverlo, sí pensarlo.

## Hito 6

## Hito 7

[x] Por defecto sigue el tema del sistema (useColorScheme).

[x] En Ajustes se puede elegir Claro, Oscuro o Sistema, y la elección se guarda.

[x] No queda ningún color escrito a mano en las pantallas: buscá # en el código.

[x] La barra de estado se lee bien en los dos temas.

## Hito 8

[x] El APK se instala en un teléfono Android real. Si no conseguís uno, en el emulador.

[x] La app instalada tiene su nombre y su ícono, no los de Expo.

[x] Todo lo de los hitos anteriores funciona en la build igual que en desarrollo.

[x] El link de descarga de la build está en el README.
