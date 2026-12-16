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

[ ] La lista de Inicio viene de la API.

[ ] El Detalle pide su propio dato por id: no recibe el objeto entero por parámetro.

[ ] Mientras carga, se ve un indicador de carga.

[ ] Si falla (probalo cortando internet en el emulador), se ve un mensaje y un botón "Reintentar" que funciona.

[ ] Si la API devuelve una lista vacía, se ve un mensaje que lo dice.

[ ] Deslizar la lista hacia abajo la actualiza.

[ ] Las respuestas de la API tienen sus tipos de TypeScript. No hay ningún any.

## Hito 4

[ ] Marcar un favorito en el Detalle se ve al instante en Inicio y en Favoritos, sin recargar nada.

[ ] Se puede desmarcar desde cualquiera de las tres pantallas.

[ ] Si no hay favoritos, la tab muestra un mensaje que invita a agregar.

[ ] Ningún componente recibe los favoritos por props solo para pasárselos a un hijo.

[ ] En la PR, explicá con tus palabras por qué no alcanzaba con useState.

## Hito 5

[ ] Marcás favoritos, cerrás la app del todo (deslizándola en recientes), la abrís y siguen ahí.

[ ] Al abrir la app no se ve un instante de "no hay favoritos" antes de que carguen los guardados.

[ ] En Ajustes hay un botón "Borrar favoritos" que pide confirmación antes de borrar.

[ ] En la PR, contá qué pasaría si lo guardado tiene una forma vieja (por ejemplo, después de cambiar la store). No hace falta resolverlo, sí pensarlo.

## Hito 6

## Hito 7

## Hito 8

[ ] El APK se instala en un teléfono Android real. Si no conseguís uno, en el emulador.

[ ] La app instalada tiene su nombre y su ícono, no los de Expo.

[ ] Todo lo de los hitos anteriores funciona en la build igual que en desarrollo.

[ ] El link de descarga de la build está en el README.
