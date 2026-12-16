# Javascript moderno

## Const y let

Para empezar, una variable es un espacio en la memoria que le asignamos un nombre y dentro de este espacio podemos guardar el valor que queramos, ya que este puede ser utilizado más adelante. Permite un tipo de dato, podría ser integer, string, boolean, array, etc.

### let

En javascript se usa el let para crear una variable. Se puede crear primeramente a esta variable dándole un nombre y en otro paso asignarle el valor, sería algo como:\
`let nombre;`\
`nombre = 'Ramiro';`

También se puede declarar el nombre y el contenido que guarda dentro de la misma línea:\
`let nombre = 'Ramiro';` <br>

Hay 2 limitaciones:

1. El nombre solo puede contener letras, números, $ y/o \_
2. El primer caracter no puede ser un número.
3. No se pueden usar palabras claves como let, class, return, function, etc<br>

Case matters --> No es lo mismo apple que APPLE\
Si la variable tiene varias palabras, se suele usar camelCase para separarlas<br>

### var

Se usaba antes, pero algunas de las principales diferencias son:

- let vive detnro de un bloque {} y var ignora los bloques, se queda en la función donde nació o es global.

- Si quiero pisar let reescribiendola otra vez, me arroja error. Var, en cambio, se sobrescribe.
  lo que no se puede es declarar `let variable = '';` 2 veces (Arroja error), pero si se puede declarar una vez `let nombre = 'Ramiro';` y luego pisar el valor simplemente poniendo `nombre = 'Carlos'`.

- var inicializa como undefined y al leerla me devuelve este undefined. let se queda en una zona muerta temporal y lanza un ReferenceError si la quiero usar antes de declararla.<br>

### const

La diferencia principal con let es que a las constantes no se les puede cambiar el valor.

`const nombre = 'Ramiro';`

Se suelen usar palabras en mayúscula separadas por guión bajo. Un ejemplo típico es cuando declaro colores:

```
const COLOR_RED = "#F00";
const COLOR_GREEN = "#0F0";
const COLOR_BLUE = "#00F";
const COLOR_ORANGE = "#FF7F00";
```

<br>
Algunas son conocidas antes de la ejecución como el caso de los colores, pero en otros caso se calculan en run-time, pero no cambian después de la asignación.

Por ejemplo:

`const pageLoadTime = ;`
<br>

Un detalle es que las constantes escritas en mayúscula se suelen usar para valores hardcodeados.<br>

## Arrow functions

Simplemente es una forma simplificada de escribir funciones, se ven algo así: \
`let func = (arg1, arg2, ..., argN) => expression;`<br>

Se envían parámetros o argumentos (arg1, arg2) y se evalua la expresión que se encuentra a la derecha. Es una versión resumida de esto:

<br>

```
let func = function(arg1, arg2, ..., argN) {
  return expression;
};
```

<br>
Por ejemplo:

`let sum = (a, b) => a + b;`

`alert (sum(1,2));`

- Si paso 1 solo parámetro, puedo omitir los paréntesis.
- Puedo no pasar argumentos, pero en ese caso debo poner los paréntesis vacíos.
- Se pueden crear igual que las Function Espressions. Por ejemplo, para crear dinamicamente una función:

```
let age = prompt("What is your age?", 18);

let welcome = (age < 18) ?
  () => alert('Hello!') :
  () => alert("Greetings!");

welcome();
```

### Multiline arrow functions

A veces se necesitan múltiples expresiones y encerrarlos entre llaves. Cuando la función está encerrada entre llaves, necesita un return para devolver un valor. Ejemplo:

```
let sum = (a, b) => {
  let result = a + b;
  return result;
};

alert( sum(1, 2) );
```

## Object.keys,values,entries

### Object.keys()

Al aplicarlo sobre un objeto, nos devuelve un listado o array de strings con cada una de las claves de ese objeto. Las claves del objeto serían los nombres de las variables. Ejemplo:

```
const persona1 = {
  nombre: "Ramiro",
  apellido = "Parisi",
  edad = 23,
};

console.log(Object.keys(persona1))
```

Esto me devolvería un array con los siguientes valores:
['nombre', 'apellido', 'edad']

### Object.value()

Funciona como Object.key() pero este devuelve el valor de esas llaves(variables).

Nos devolvería un array con los siguientes valores:
['Ramiro', 'Parisi', 23]

### Object.entries()

Devuelve un array de arrays, un array en el que cada posición es un array. Estos sub arrays tienen en el valor 0 la clave y en el valor 1 el valor.

`console.log(Object.entries(persona1))`

Esto me devolvería un array con los siguientes valores:
[['nombre', 'Ramiro'], ['apellido', 'Parisi'], ['edad', 23]]

## Destructuring assignment

Las 2 estructuras que más se usan en javascript son objetos y arreglos.

Cuando se pasan estos elementos a una función, a veces no se necesitan todos.

Destructuring assignment es una sintaxis que permite desempaquetar arreglos u objetos en varias variables.

### Desestructurar un arreglo

```
let arr = ["John", "Smith"]

let [firstName, surname] = arr;

alert(firstName);
alert(surname);
```

Ahora se puede trabajar con esas variables separadas, en vez de con valores del arreglo.

Simplemente se copian y pegan los valores en variables, no quiere decir que se borre el arreglo.

Se pueden saltear elementos simplemente con una coma y un espacio vacío. Ejemplo:

```
let [nombre, , edad] = ["Ramiro", "Parisi", 23]
```

Se puede utilizar cualquier elemento asignable. Por ejemplo, la propiedad de un objeto:

```
let user = {};
[user.name, user.surname] = "John Smith".split(' ');

alert(user.name);
alert(user.surname);
```

Se puede loopear con .entries(). Podemos utilizarlo junto con la desestructuración para recorrer las claves y los valores de un objeto:

```
let user = {
  name: "John",
  age: 30
};

// Loopeo las keys y los values
for (let [key, value] of Object.entries(user)) {
  alert(`${key}:${value}`);
}
```

Esto arroja: name:John, después age:30

- Se puede usar para intercambiar valores:

Primero asigno como invitada a Jane y como admin a Pete, luego cambio los valores de las variables para poner a Jane como admin y a Pete como invitado

```
let guest = "Jane";
let admin = "Pete";

[guest, admin] = [admin, guest];

alert(`${guest} ${admin}`);
```

#### The rest

Volviendo con destructuring assignment, si quiero 2 variables de los primeros 2 valores de un arreglo de muchos elementos, simplemente los ignoro, sería algo así:

```
let [name1, name2] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];

alert(name1);
alert(name2);
```

Pero puedo asignar a el resto en una sola variable, poniendo ... + nombre de la variable:

```
let [name1, name2, ...titles] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
Ahora titles = ["Consul", "of the Roman Republic"]
```

### Object destructuring

La sintaxis básica es:
`let {var1, var2} = {var1:…, var2:…}`

Tenemos que tener un objeto en el lado derecho que queramos descomponer en variables, el lado izquierdo tiene un patrón similar a un objeto para las propiedades. Ejemplo:

```
let options = {
  title: "Menu",
  width: 100,
  height: 200
};

let {title, width, height} = options;

alert(title);  // Menu
alert(width);  // 100
alert(height); // 200
```

Las propiedades options.title, options.width y options.heigh estás asignadas a las variables correspondientes.

El orden no importa, esto también es válido:

`let {height, width, title} = { title: "Menu", height: 200, width: 100 }`

Si queremos asignar una propiedad a una variable con otro nombre, por ejemplo, hacer que `options.width` se asigne a la variable llamada `w`, podemos especificar el nombre de la variable utilizando dos puntos:

```
let options = {
  title: "Menu",
  width: 100,
  height: 200
};

// { sourceProperty: targetVariable }
let {width: w, height: h, title} = options;

// width -> w
// height -> h
// title -> title

alert(title);  // Menu
alert(w);      // 100
alert(h);      // 200
```

Igual que en los arrays o function parameters, los valores predeterminados pueden ser cualquier expresión, o incluso llamadas a funciones. Estos se evalúan si no se proporciona el valor.

Se les puede asignar el valor luego de que el objeto haya sido creado, ejemplo:

```
let options = {
  title: "Menu"
};

let {width = prompt("width?"), title = prompt("title?")} = options;

alert(title);
alert(width);
```

Si tenemos un objeto complejo, también podemos extraer solo la propiedad que necesitamos como una variable:

```
let options = {
  title: "Menu",
  width: 100,
  height: 200
};

let { title } = options;

alert(title);
```

#### Qué ocurre cuando no hay let?:

Esto no funcionaría:

```
let title, width, height;

{title, width, height} = {title: "Menu", width: 200, height: 100};
```

El problema es que JavaScript interpreta {...} en el flujo principal del código (es decir, fuera de otra expresión) como un bloque de código. Estos bloques de código pueden utilizarse para agrupar sentencias, de la siguiente manera:

```
{
  // a code block
  let message = "Hello";
  // ...
  alert( message );
}
```

En este caso, JavaScript asume que se trata de un bloque de código; por eso se produce un error. Lo que buscamos, en cambio, es la desestructuración.

Para indicarle a JavaScript que no se trata de un bloque de código, podemos envolver la expresión entre paréntesis (...):

```
let title, width, height;

({title, width, height} = {title: "Menu", width: 200, height: 100});

alert( title ); // Menu
```

### Nested destructuring (Desestructuración anidada)

Si un objeto o un array contiene otros objetos o arrays anidados, podemos utilizar patrones más complejos en el lado izquierdo para extraer elementos situados a mayor profundidad.

En el código siguiente, options contiene otro objeto en la propiedad size y un array en la propiedad items. El patrón situado en el lado izquierdo de la asignación presenta la misma estructura, lo que permite extraer valores de dichos elementos:

```
let options = {
  size: {
    width: 100,
    height: 200
  },
  items: ["Cake", "Donut"],
  extra: true
};

// destructuring assignment split in multiple lines for clarity
let {
  size: { // put size here
    width,
    height
  },
  items: [item1, item2], // assign items here
  title = "Menu" // not present in the object (default value is used)
} = options;

alert(title);  // Menu
alert(width);  // 100
alert(height); // 200
alert(item1);  // Cake
alert(item2);  // Donut
```

### Smart function parameters

Hay ocasiones en las que una función tiene muchos parámetros Se suele usar en el caso de las interfaces de usuario. Ejemplo: Una función que crea un menú: ancho, alto, título, lista de elementos, etcétera.

No se tiene que escribir de esta manerda!!!:

`function showMenu(title = "Untitled", width = 200, height = 100, items = []) {
  // ...
}`

El problema está en cómo recordar el orden de los argumentos. Otro problema es cómo llamar a una función cuando la mayoría de los parámetros tienen valores predeterminados adecuados.

Podemos pasar parámetros como un objeto, y la función los desestructura inmediatamente en variables:

```
// Le pasamos el objeto a la función
let options = {
  title: "My menu",
  items: ["Item1", "Item2"]
};

// inmediatamente se expande a variables
function showMenu({title = "Untitled", width = 200, height = 100, items = []}) {
  // title, items – de options,
  // width, height – defaults
  alert( `${title} ${width} ${height}` ); // My Menu 200 100
  alert( items ); // Item1, Item2
}

showMenu(options);
```

## Rest parameters and spread syntax

### Rest parameters

Una función puede ser llamada con cualquier cantidad de argumentos, independientemente de cómo esté definida.

Ejemplo:

```
function sum(a, b) {
  return a + b;
}

alert( sum(1, 2, 3, 4, 5) );
```

Solo se tomarían los primeros 2.

El resto de los parámetros en la función, pueden ser incluidos en la función si uso 3 puntos (...) seguido de un arreglo que los contenga.
Ejemplo:

```
function sumAll(...args) { // args is the name for the array
  let sum = 0;

  for (let arg of args) sum += arg;

  return sum;
}

alert( sumAll(1) ); // 1
alert( sumAll(1, 2) ); // 3
alert( sumAll(1, 2, 3) ); // 6
```

Otro ejemplo:

Creo un componente personalizado:

```
const ThemedCard = ({ style, ...props }) => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  return (
    <View
      style={[{ backgroundColor: theme.uiBackground}, styles.card, style]}
      {...props}
    />
  )
}
```

Luego, cuando lo invoco en alguna pantalla, le paso todas las propiedades que quiera:

```
...
<ThemedCard style={styles.card}>
</ThemedCard>

const styles = StyleSheet.create({
    card: {
    width: "90%",
    marginHorizontal: "5%",
    marginVertical: 10,
    padding: 10,
    paddingLeft: 14,
    borderLeftColor: Colors.primary,
    borderLeftWidth: 4
  },
})
```

### Spread syntax

Sirve para pasar un array como argumento. Hay una función que devuelve el mayor número de una lista, se llama Math.max(), si le paso un array, me arroja nulo, porque esta función espera argumentos.

Por lo tanto, acá aparece spread que es parecida a rest pero hace lo contrario. Cuando paso un array llamado arr de la siguiente manera: ...arr, se "expande" como un objeto iterable en una lista de argumentos. Ejemplo:

```
let arr = [3, 5, 1];

alert( Math.max(...arr) ); // 5 (spread turns array into a list of arguments)
```

- Se pueden pasar múltiples arrays, así:

```
let arr1 = [1, -2, 3, 4];
let arr2 = [8, 3, -8, 1];

alert( Math.max(...arr1, ...arr2) ); // 8
```

- Se puede usar para mergear arrays:

```
let arr = [3, 5, 1];
let arr2 = [8, 9, 15];

let merged = [0, ...arr, 2, ...arr2];

alert(merged); // 0,3,5,1,2,8,9,15 (0, then arr, then 2, then arr2)
```

- Se puede usar spread para convertir un string en un array de caracteres:

```
let str = "Hello";

alert( [...str] ); // H,e,l,l,o
```

- Spread utiliza internamente iteradores para recopilar elementos, del mismo modo que lo hace for..of.

Por tanto, en el caso de una cadena de texto, `for..of` devuelve caracteres y `...str` se convierte en "H", "e", "l", "l", "o". La lista de caracteres se pasa al inicializador de arreglos `[...str]`.

Para esta tarea en particular, también podríamos utilizar `Array.from`, ya que convierte un objeto iterable (como una cadena de texto) en un arreglo:

```
let str = "Hello";

// Array.from converts an iterable into an array
alert( Array.from(str) ); // H,e,l,l,o
```

### Copiar un arreglo/objeto

Con spread se puede hacer lo mismo que con Object.assign()

```
let arr = [1, 2, 3];

let arrCopy = [...arr]; // spread the array into a list of parameters
// then put the result into a new array

// do the arrays have the same contents?
alert(JSON.stringify(arr) === JSON.stringify(arrCopy)); // true

// are the arrays equal?
alert(arr === arrCopy); // false (not same reference)

// modifying our initial array does not modify the copy:
arr.push(4);
alert(arr); // 1, 2, 3, 4
alert(arrCopy); // 1, 2, 3
```

Se puede hacer lo mismo para crear una copia de un objeto:

```
let obj = { a: 1, b: 2, c: 3 };

let objCopy = { ...obj }; // spread the object into a list of parameters
// then return the result in a new object

// do the objects have the same contents?
alert(JSON.stringify(obj) === JSON.stringify(objCopy)); // true

// are the objects equal?
alert(obj === objCopy); // false (not same reference)

// modifying our initial object does not modify the copy:
obj.d = 4;
alert(JSON.stringify(obj)); // {"a":1,"b":2,"c":3,"d":4}
alert(JSON.stringify(objCopy)); // {"a":1,"b":2,"c":3}
```

Esta forma de copiar un objeto es mucho más concisa que `let objCopy = Object.assign({}, obj)`, o, en el caso de un array, `let arrCopy = Object.assign([], arr)`, por lo que es preferible usarla.

## Array methods - map/filter/find

### find

Si tengo un array de objetos, find me sirve para encontrar un objeto usando una condición específica.

La sintaxis es la siguiente:

```
let result = arr.find(function(item, index, array) {
  // Si es true, retorna el item y se frena la iteración
  // Si no encuentra, retorna undefined
});
```

Ejemplo, si quiero encontrar el usuario con id=1, hago esto:

```
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"}
];

let user = users.find(item => item.id == 1);

alert(user.name); // John
```

- El método arr.findIndex devuelve el índice donde se encontró el elemento en lugar del elemento. Se devuelve el valor de -1 si no se encuentra nada.

- El método arr.findLastIndex es como findIndex, pero busca de derecha a izquierda.

### filter

find es para 1 solo elementro, filter es para traerme varios.
La sintaxis es similar, pero retorna un array de los elementos con los que matcheó:

```
let results = arr.filter(function(item, index, array) {
  // Si es true, el item se agrega a los resultados y continua la iteración
  // returna array vacío si no encuentra nada
});
```

Ejemplo:

```
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"}
];

// returns array of the first two users
let someUsers = users.filter(item => item.id < 3);

alert(someUsers.length); // 2
```

### map

Es un método de transformación de arreglos, no como los anteriores que sirven para filtrar.

Llama a la función para cada elemento del array y devuelve el array de resultados.

Sintaxis:

```
let result = arr.map(function(item, index, array) {
  // retorna el nuevo valor, en vez de el item
});
```

Ejemplo de como transformo cada elemento en su longitud de string:

```
let lengths = ["Bilbo", "Gandalf", "Nazgul"].map(item => item.length);
alert(lengths); // 5,7,6
```

Me gustó, así que profundicé más en Map.

## Map

Es una colección de claves, como un objeto. Pero Map permite claves de cualquier tipo.

Métodos y propiedades:

- new Map()
- map.set(key,value) -> almacena el valor por clave
- map.get(key) -> retorna el valor de la clave
- map.has(key) -> retorna true si existe la clave
- map.delete(key) -> elimina el par clave/valor por la clave
- map.clear() -> elimina todo del map
- map.size -> devuelve el recuento de elementos

Se pueden usar objetos como claves:

```
let john = { name: "John" };

// for every user, let's store their visits count
let visitsCountMap = new Map();

// john is the key for the map
visitsCountMap.set(john, 123);

alert( visitsCountMap.get(john) ); // 123
```

Una de las features más importantes es usar objetos como keys en objetos. Ejemplo:

```
let john = { name: "John" };
let ben = { name: "Ben" };

let visitsCountObj = {}; // try to use an object

visitsCountObj[ben] = 234; // try to use ben object as the key
visitsCountObj[john] = 123; // try to use john object as the key, ben object will get replaced

// That's what got written!
alert( visitsCountObj ["[object Object]"]); //123
```

### Cómo compara Maps las claves?

Usa el algoritmo SameValueZero. Es estricto como ===, pero la diferencia es que Nan se considera igual a Nan, entonces Nan se puede usar como clave.

### Iteración de map

Hay 3 métodos para iterar sobre un map:

- map.keys() -> Devuelve la clave
- map.values() -> Devuelve los valores
- map.entries() -> Devuelve ambas

### Diferencias entre object y map

- Tipos de claves: Un objeto convierte las claves a string o usa symbol (por ejemplo, un objeto usado como clave se vuelve "[object Object]"). Un Map acepta cualquier valor (objetos, funciones, números, etc.) y respeta su tipo exacto.

- Iteración: Un Map es iterable de forma nativa (for...of, .forEach(), .entries()) y mantiene siempre el orden de inserción. En un objeto necesito helpers como Object.entries() o bucles como for...in (que también pueden tocar propiedades heredadas).

- JSON y métodos: Los objetos se serializan directo con JSON.stringify() y permiten definir métodos como propiedades. Un Map usa métodos como .set(), .get(), .has() y .delete() y no se serializa directo a JSON sin convertirlo antes.

### Cuándo usar object y cuándo map?

- Usar un Objeto para representar entidades con campos conocidos (como un usuario { nombre: "Ana", rol: "admin" }), configuraciones o datos que voy a enviar o leer como JSON.

- Usar un Map como diccionario dinámico, caché, contador de frecuencias o cuando necesito asociar datos a objetos o referencias sin mutarlos.

## Módulos (import/export)

Un módulo puede contener una clase o una librería de funciones.

Simplemente es un archivo. Es un script.

Los módulos trabajan vía http(s), no de manera local:

Si se intenta abrir una página web localmente, a través del protocolo file://, las directivas de importación/exportación no funcionan. Se debe utilizar un servidor web local, como un servidor estático, o utilizar la capacidad de "servidor en vivo" del editor, como VS Code Live Server Extension para probar los módulos.

#### ¿En qué se diferencian los módulos en comparación con los scripts "normales"?

Hay funciones principales, válidas tanto para JavaScript del lado del navegador como del servidor.

#### Module-level scope

Cada módulo tiene su propio alcance de nivel superior. Es decir, las variables y funciones de nivel superior de un módulo no se ven en otros scripts.

Ejemplo: se importan dos scripts y hello.js intenta utilizar la variable de usuario declarada en user.js. Falla porque es un módulo separado (va a aparecer un error en la consola):

```
<!doctype html>
<script type="module" src="user.js"></script>
<script type="module" src="hello.js"></script>
```

Los módulos deben usar export e import:

```
index:
<!doctype html>
<script type="module" src="user.js"></script>
<script type="module" src="hello.js"></script>

user.js:
let user = "John";

hello.js:
import {user} from './user.js';

document.body.innerHTML = user; // John
```

En el navegador, también existe un alcance de nivel superior independiente para cada `<script type="module">`.

Acá hay dos scripts en la misma página, ambos de tipo = "módulo". No ven las variables de nivel superior de cada uno:

```
<script type="module">
  // The variable is only visible in this module script
  let user = "John";
</script>

<script type="module">
  alert(user); // Error: user is not defined
</script>
```

#### import.meta

Este objeto .meta tiene la información de el módulo que estoy importando.

En el browser tiene la url del script, o la url de la página si es dentro de html:

```
<script type="module">
  alert(import.meta.url); // script URL
  // for an inline script - the URL of the current HTML-page
</script>
```

#### Async works on inline scripts

Para scripts que no son de módulo, async solo funciona en scripts externos. Los scripts asíncronos se ejecutan inmediatamente cuando están listos, independientemente de otros scripts o del documento HTML.

Para scripts de módulos, también funciona en scripts en línea.

Por ejemplo, el siguiente script en línea tiene async, por lo que no espera nada.

Realiza la importación (obtiene ./analytics.js) y se ejecuta cuando está listo, incluso si el documento HTML aún no está terminado o si aún hay otros scripts pendientes.

Esto es bueno para funciones que no dependen de nada, como contadores, anuncios y detectores de eventos a nivel de documento.

```
<!-- all dependencies are fetched (analytics.js), and the script runs -->
<!-- doesn't wait for the document or other <script> tags -->
<script async type="module">
  import {counter} from './analytics.js';

  counter.count();
</script>
```

#### External scripts

Los scripts que tienen el tipo "Módulo" son diferentes en 2 aspectos:

1. Los scripts externos que tienen el mismo src, corren una sola vez:

```
<!-- the script my.js is fetched and executed only once -->
<script type="module" src="my.js"></script>
<script type="module" src="my.js"></script>
```

2. Los scripts externos que tienen otro origen requieren de CORS headers, los llamados Cross-Origin Requests. Es decir, si el script de un módulo se recupera de otro origen, el servidor remoto debe proporcionar un header Access-Control-Allow-Origin que permita la recuperación.

```
<!-- another-site.com must supply Access-Control-Allow-Origin -->
<!-- otherwise, the script won't execute -->
<script type="module" src="http://another-site.com/their.js"></script>
```

#### No "bare" modules allowed

La importación debe tener una URL relativa o absoluta. Los módulos sin ruta se llaman bare modules (módulos desnudos).Ejemplo de cómo NO importar:

`import {sayHi} from 'sayHi';`
Tiene que ser una ruta o arhcivo:

`import {sayHi} from './sayHi.js';`

### Export

#### Export before declarations

```
// export an array
export let months = ['Jan', 'Feb', 'Mar','Apr', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// export a constant
export const MODULES_BECAME_STANDARD_YEAR = 2015;

// export a class
export class User {
  constructor(name) {
    this.name = name;
  }
}
```

Tener en cuenta que exportar antes de una clase o función no la convierte en una expresión de función. Sigue siendo una declaración de función, aunque exportada.

No se recomienda punto y coma después de las declaraciones de funciones y clases.

#### Export apart from declarations

```
function sayHi(user) {
  alert(`Hello, ${user}!`);
}

function sayBye(user) {
  alert(`Bye, ${user}!`);
}

export {sayHi, sayBye};
```

#### Export as

`export {sayHi as hi, sayBye as bye};`

#### Export default

Se usa principalmente 2 módulos:

1. Módulos que contienen una biblioteca o un conjunto de funciones (como `say.js`, mencionado anteriormente).
2. Módulos que declaran una única entidad; por ejemplo, un módulo `user.js` que exporta únicamente la clase `User`.

Naturalmente, esto implica una gran cantidad de archivos, ya que cada componente requiere su propio módulo; sin embargo, esto no supone ningún problema. De hecho, la navegación por el código resulta más sencilla si los archivos tienen nombres adecuados y están organizados en carpetas.

Los módulos ofrecen una sintaxis especial, `export default` («exportación por defecto»), que permite implementar mejor el enfoque de «un único elemento por módulo».

```
export default class User { // just add "default"
  constructor(name) {
    this.name = name;
  }
}
```

Tiene que haber 1 solo export default por archivo.

Luego se tiene que importar sin llaves:
`import User from './user.js';`

Si exporto sin default, importo con llaves:
`export class User {...}`

`import {User} from ...`

Si exporto con default, importo sin llaves:
`export default class User {...}`

`import User from ...`

## Promesas

Existe un "producing code" que realiza una tarea y requiere tiempo; por ejemplo, un código que carga datos a través de una red y un "consuming code" que necesita el resultado generado por el "código productor" una vez que esté listo. Puede haber varias funciones que requieran dicho resultado.

Una **promesa** es un objeto especial de JavaScript que vincula el "código productor" con el "código consumidor".

El "código productor" se toma el tiempo necesario para generar el resultado prometido, y la "promesa" pone dicho resultado a disposición de todo el código suscrito una vez que está listo.

La sintaxis del constructor para una promesa es:

`let promise = new Promise(function(resolve, reject) {});`

La función que se pasa a _new Promise_ se llama executor. Cuando se crea una nueva promise, el executor se ejecuta automáticamente. Este tiene el código encargado de generar el resultado.

Los argumentos "resolve" y "reject", son callbacks proporcionados por javascript. Nuestro código está únicamente en el "executor".

Cuando el "executor" obtiene un resultado, sin importar si es pronto o tarde, debe invocar uno de estos callbacks:

- `resolve(value)`: se utiliza si la tarea ha finalizado correctamente, devolviendo el valor resultante.
- `reject(error)`: se utiliza si ha ocurrido un error; en este caso, `error` es el objeto que representa dicho error.

El objeto **promesa** que devuelve el constructor `new Promise` posee las siguientes propiedades internas:

- `state`: inicialmente es `"pending"`; posteriormente, cambia a `"fulfilled"` (cumplida) si se invoca `resolve`, o a `"rejected"` si se invoca `reject`.
- `result`: inicialmente es `undefined`; después, toma el valor `value` cuando se llama a `resolve(value)`, o el valor `error` cuando se llama a `reject(error)`.

Por tanto, el "executor" termina llevando la promesa a uno de estos estados:

![Estados](image.png)

### Consumers: Then

Un objeto Promise actúa como nexo entre el ejecutor (el "código productor") y las funciones consumidoras, que recibirán el resultado o el error. Las funciones consumidoras pueden registrarse (suscribirse) mediante los métodos .then y .catch.

Sintaxis:

```
promise.then(
  function(result) { /* handle a successful result */ },
  function(error) { /* handle an error */ }
);
```

### Consumers: Catch

Si solo mw interesan los errores, puedo usar `null` como primer argumento: `.then(null, errorHandlingFunction)`. O bien, puedo usar `.catch(errorHandlingFunction)`, que es exactamente lo mismo:

```
let promise = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("Whoops!")), 1000);
});

// .catch(f) is the same as promise.then(null, f)
promise.catch(alert); // shows "Error: Whoops!" after 1 second
```

### Cleanup: finally

Al igual que existe una cláusula `finally` en una estructura `try {...} catch {...}` convencional, también existe `finally` en las promesas.

La llamada `.finally(f)` es similar a `.then(f, f)` en el sentido de que `f` se ejecuta siempre, una vez que la promesa se ha resuelto (ya sea mediante una resolución o un rechazo).

El propósito de `finally` es establecer un manejador para realizar tareas de limpieza o finalización una vez que han concluido las operaciones previas.

Por ejemplo: detener indicadores de carga, cerrar conexiones que ya no son necesarias, etc.

El código puede ser algo como:

```
new Promise((resolve, reject) => {
  /* do something that takes time, and then call resolve or maybe reject */
})
  // runs when the promise is settled, doesn't matter successfully or not
  .finally(() => stop loading indicator)
  // so the loading indicator is always stopped before we go on
  .then(result => show result, err => show error)
```

## async/await

Es una sintaxis especial para trabajar con promesas.

### Async

Se puede poner antes de una función, así:

```
async function f() {
  return 1;
}
```

La palabra async antes de una función simplemente significa que la función retorna una promesa. Otros valores se envuelven automáticamente en una promesa resuelta.

Por ejemplo, esta función devuelve una promesa resuelta con el resultado 1:

```
async function f() {
  return 1;
}

f().then(alert); // 1
```

Se puede explicitamente retornar una promesa, sería lo mismo:

```
async function f() {
  return Promise.resolve(1);
}

f().then(alert); // 1
```

Así pues, `async` garantiza que la función devuelva una promesa, envolviendo en ella cualquier elemento que no sea una promesa. Bastante sencillo, ¿verdad? Pero eso no es todo.

### Await

**Solo funciona adentro de una función asíncrona.**

Sintaxis:

`let value = await promise;`

`await` hace que JavaScript espere hasta que dicha promesa se resuelva y devuelva su resultado.

Ejemplo:

```
async function f() {

  let promise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("done!"), 1000)
  });

  let result = await promise; // wait until the promise resolves (*)

  alert(result); // "done!"
}

f();
```

`await` suspende literalmente la ejecución de la función hasta que la promesa se resuelve, y luego la reanuda con el resultado de dicha promesa. Esto no consume recursos de la CPU, ya que el motor de JavaScript puede realizar otras tareas mientras tanto: ejecutar otros scripts, gestionar eventos, etc.

Simplemente es una sintaxis más elegante para obtener el resultado de una promesa en comparación con `promise.then`. NO CAMBIA NADA EN SENTIDO DE PERFORMANCE, PRÁCTICA, ETC

Ejemplo:

```
async function showAvatar() {

  // read our JSON
  let response = await fetch('/article/promise-chaining/user.json');
  let user = await response.json();

  // read github user
  let githubResponse = await fetch(`https://api.github.com/users/${user.name}`);
  let githubUser = await githubResponse.json();

  // show the avatar
  let img = document.createElement('img');
  img.src = githubUser.avatar_url;
  img.className = "promise-avatar-example";
  document.body.append(img);

  // wait 3 seconds
  await new Promise((resolve, reject) => setTimeout(resolve, 3000));

  img.remove();

  return githubUser;
}

showAvatar();
```

- await trabaja bien en top level, cuando estamos en un módulo. Ejemplo:

```
// we assume this code runs at top level, inside a module
let response = await fetch('/article/promise-chaining/user.json');
let user = await response.json();

console.log(user);
```

Si no estamos usando módulos o si tengo que ofrecer compatibilidad con browsers antiguos, existe un método: Envolver el código en una función async anónima:

```
(async () => {
  let response = await fetch('/article/promise-chaining/user.json');
  let user = await response.json();
  ...
})();
```

# Typescript básico:

## Tipos

### Object types

Pueden ser anónimos:

```
function greet(person: { name: string; age: number }) {
  return "Hello " + person.name;
}
```

O pueden tener un nombre, usando una interfaz:

```
interface Person {
  name: string;
  age: number;
}

function greet(person: Person) {
  return "Hello " + person.name;
}
```

O con alias:

```
type Person = {
  name: string;
  age: number;
};

function greet(person: Person) {
  return "Hello " + person.name;
}
```

#### Optional property

Para marcar que una propiedad de un objeto es opcional, simplemente le pongo un '?' al final del nombre:

```
interface PaintOptions {
  shape: Shape;
  xPos?: number;
  yPos?: number;
}
```

#### readonly propierties

Las propiedades se pueden marcar como solo lecturas simplemente poniendo readonly antes del nombre de la propiedad:

```
interface SomeType {
  readonly prop: string;
}
```

Claramente, no podemos reasignarle el valor a esta propiedad.

#### Extending types

Se puede contar con tipos que pueden ser versiones más específicas de otros tipos.

Por ejemplo, podríamos tener un tipo `BasicAddress` que describa los campos necesarios para enviar cartas y paquetes en los Estados Unidos.

```
interface BasicAddress {
  name?: string;
  street: string;
  city: string;
  country: string;
  postalCode: string;
}
```

A veces, las direcciones incluyen un número de unidad si el edificio en cuestión cuenta con varias unidades. En ese caso, podemos definir una `AddressWithUnit`.

```
interface AddressWithUnit {
  name?: string;
  unit: string;
  street: string;
  city: string;
  country: string;
  postalCode: string;
}
```

Esto cumple su función, pero el inconveniente es que tuvimos que repetir todos los demás campos de `BasicAddress`, a pesar de que nuestros cambios eran meramente aditivos. En su lugar, podemos extender el tipo original `BasicAddress` y añadir únicamente los nuevos campos que son específicos de `AddressWithUnit`.

```
interface BasicAddress {
  name?: string;
  street: string;
  city: string;
  country: string;
  postalCode: string;
}

interface AddressWithUnit extends BasicAddress {
  unit: string;
}
```

La palabra `extends` en una interfaz permite copiar miembros de otros tipos con nombre y añadir cualquier miembro nuevo que deseemos. Esto es útil para reducir la cantidad de código repetitivo en las declaraciones de tipos, así como para indicar que varias declaraciones distintas de una misma propiedad podrían estar relacionadas entre sí. Por ejemplo, `AddressWithUnit` no necesitó repetir la propiedad `street`; y, dado que `street` proviene de `BasicAddress`, quien lea el código sabrá que ambos tipos guardan algún tipo de relación.

Las interfaces también pueden extenderse a partir de múltiples tipos.

```
interface Colorful {
  color: string;
}

interface Circle {
  radius: number;
}

interface ColorfulCircle extends Colorful, Circle {}

const cc: ColorfulCircle = {
  color: "red",
  radius: 42,
};
```

#### Intersection types

Es un constructor que sirve para combinar objetos. Se define usando '&':

```
interface Colorful {
  color: string;
}
interface Circle {
  radius: number;
}

type ColorfulCircle = Colorful & Circle;
```

```
function draw(circle: Colorful & Circle) {
  console.log(`Color was ${circle.color}`);
  console.log(`Radius was ${circle.radius}`);
}

// okay
draw({ color: "blue", radius: 42 });
```

#### Generic object types

Si tengo un objeto que dentro puede tener propiedades de distintos tipos como strings, números, etc. Puedo definirlo así:

```
interface Box {
  contents: any;
}
```

Al marcar el tipo como any, puede funcionar pero me traería problemas a futuro.

Si lo intento solucionar con unknown, aunque sepa de que tipos son las propiedades, tendría que usar checks.

Un enfoque con seguridad de tipos consistiría, en cambio, en definir distintas estructuras de tipo `Box` para cada tipo de contenido.

```
interface NumberBox {
  contents: number;
}

interface StringBox {
  contents: string;
}

interface BooleanBox {
  contents: boolean;
}
```

Para eso, luego habría que crear diferentes funciones y sería mucho código demás.

En cambio, se puede hacer una **generic box type** que declara un **type parameter**:

```
interface Box<Type> {
  contents: Type;
}
```

Es Una "caja de tipo", que es algo cuyo contenido es de tipo _Type_. Más adelante, cuando se hace referencia a _Box_, hay que proporcionar un argumento de tipo en lugar de _Type_.

`let box: Box<string>;`

`Box` sería como una plantilla para un tipo real, donde `Type` es un marcador de posición que será reemplazado por otro tipo.

#### The array type

Es ideal que las estructuras de datos operen de este modo, ya que así pueden reutilizarse con distintos tipos de datos.

Hay 2 formas de declarar a los arrays sabiendo sus tipos de datos:

```
function doSomething(value: Array<string>) {
  // ...
}

let myArray: string[] = ["hello", "world"];

// either of these work!
doSomething(myArray);
doSomething(new Array("hello", "world"));
```

Array por si mismo tiene un tipo genérico:

```
interface Array<Type> {
  /**
   * Gets or sets the length of the array.
   */
  length: number;

  /**
   * Removes the last element from an array and returns it.
   */
  pop(): Type | undefined;

  /**
   * Appends new elements to an array, and returns the new length of the array.
   */
  push(...items: Type[]): number;

  // ...
}
```

- Hoy en día hay otras estructuras de datos que son genéricas, como Map<K, V>, Set<T> y Promise<T>. Esto es que debido a la forma en que se comportan Map, Set y Promise, pueden trabajar con cualquier conjunto de tipos.

#### ReadonlyArray

```
function doStuff(values: ReadonlyArray<string>) {
  // We can read from 'values'...
  const copy = values.slice();
  console.log(`The first value is ${values[0]}`);}
```

#### Tuple Types

Un tipo tupla es otro tipo de array que sabe exactamente cuántos elementos contiene y, además, qué tipos específicos alberga en determinadas posiciones.

`type StringNumberPair = [string, number];`

Las tuplas también pueden tener elementos "rest", los cuales deben ser de un tipo array o tupla.

```
type StringNumberBooleans = [string, number, ...boolean[]];
type StringBooleansNumber = [string, ...boolean[], number];
type BooleansStringNumber = [...boolean[], string, number];
```

- StringNumberBooleans describe una tupla cuyos dos primeros elementos son, respectivamente, una cadena y un número, pero que puede ir seguida de cualquier cantidad de valores booleanos.

- StringBooleansNumber describe una tupla cuyo primer elemento es una cadena, seguida de cualquier cantidad de valores booleanos y que termina con un número.

- BooleansStringNumber describe una tupla que comienza con cualquier cantidad de valores booleanos y termina con una cadena seguida de un número.

Una tupla con un elemento "rest" no tiene una «longitud» fija; solo cuenta con un conjunto de elementos bien definidos en posiciones específicas.

Ejemplo:

```
const a: StringNumberBooleans = ["hello", 1];
const b: StringNumberBooleans = ["beautiful", 2, true];
const c: StringNumberBooleans = ["world", 3, true, false, true, false, true];
```

## Interfaces

## Tipar funciones

Significa especificar qué tipos de datos reciben como parámetros y qué tipo de valor devuelven, para que el compilador detecte errores antes de ejecutar el código.

El tipo de una función tiene las mismas dos partes: el tipo de los argumentos y el tipo de retorno. Al escribir el tipo completo de la función, ambas partes son obligatorias. Escribimos los tipos de los parámetros como si fueran una lista de parámetros, asignando a cada uno un nombre y un tipo. Este nombre solo sirve para facilitar la lectura.

```
let myAdd: (baseValue: number, increment: number) => number = function (
  x: number,
  y: number
): number {
  return x + y;
};
```

Siempre que los tipos de parámetros coincidan, se considera un tipo válido para la función, independientemente de los nombres que se les asignen a los parámetros en el tipo de función.

La segunda parte es el tipo de retorno. Indicamos claramente cuál es el tipo de retorno usando una flecha ( =>) entre los parámetros y el tipo de retorno. Esta es una parte obligatoria del tipo de función, por lo que si la función no devuelve un valor, se usaría voiden lugar de omitirlo.

Cabe destacar que solo los parámetros y el tipo de retorno definen el tipo de función. Las variables capturadas no se reflejan en el tipo. En efecto, las variables capturadas forman parte del "estado oculto" de cualquier función y no constituyen su API.

### Inferring the types

El compilador de TypeScript puede determinar el tipo incluso si solo tienes tipos en un lado de la ecuación:

```
// The parameters 'x' and 'y' have the type number
let myAdd = function (x: number, y: number): number {
  return x + y;
};

// myAdd has the full function type
let myAdd2: (baseValue: number, increment: number) => number = function (x, y) {
  return x + y;
};
```

Esto es "contextual typing", una forma de inferencia de tipos. Esto ayuda a reducir el esfuerzo necesario para mantener el programa tipado.

### Optional and Default parameters

En TypeScript, se asume que cada parámetro es obligatorio para la función. Esto no significa que no se pueda proporcionar un valor nulo null, undefinedsino que, al llamar a la función, el compilador verifica que el usuario haya proporcionado un valor para cada parámetro. El compilador también asume que estos parámetros son los únicos que se pasarán a la función. En resumen, el número de argumentos que se le pasan a una función debe coincidir con el número de parámetros que espera.
Ejemplo:

```
function buildName(firstName: string, lastName: string) {
  return firstName + " " + lastName;
}

let result1 = buildName("Bob"); // error, too few parameters
Expected 2 arguments, but got 1.
let result2 = buildName("Bob", "Adams", "Sr."); // error, too many parameters
Expected 2 arguments, but got 3.
let result3 = buildName("Bob", "Adams"); // ah, just right
```

En JavaScript, cada parámetro es opcional y se pueden omitir si se considera oportuno -> su valor es undefined. Se puede obtener esta funcionalidad en TypeScript agregando un **?** al final de los parámetros que queremos que sean opcionales. Por ejemplo, que el parámetro del apellido sea opcional:

```
function buildName(firstName: string, lastName?: string) {
  if (lastName) return firstName + " " + lastName;
  else return firstName;
}

let result1 = buildName("Bob"); // works correctly now
let result2 = buildName("Bob", "Adams", "Sr."); // error, too many parameters
Expected 1-2 arguments, but got 3.
let result3 = buildName("Bob", "Adams"); // ah, just right
```

- Los parámetros opcionales deben ir después de los parámetros obligatorios. Si quisiéramos que el nombre fuera opcional, en lugar del apellido, tendríamos que cambiar el orden de los parámetros en la función, colocando el nombre al final de la lista.

En TypeScript, también se puede establecer un valor que se asignará a un parámetro si el usuario no proporciona uno, o si el usuario pasa uno undefineden su lugar. Estos se denominan parámetros inicializados por defecto. Asignemos por defecto el apellido a "Smith":

```
function buildName(firstName: string, lastName = "Smith") {
  return firstName + " " + lastName;
}

let result1 = buildName("Bob"); // works correctly now, returns "Bob Smith"
let result2 = buildName("Bob", undefined); // still works, also returns "Bob Smith"
```

Los parámetros inicializados por defecto que aparecen después de todos los parámetros obligatorios se tratan como opcionales y, al igual que los parámetros opcionales, pueden omitirse al llamar a su función correspondiente. Esto significa que los parámetros opcionales y los parámetros predeterminados finales compartirán características comunes en sus tipos.

### Rest parameters

Los parámetros obligatorios, opcionales y predeterminados tienen algo en común: se refieren a un solo parámetro a la vez. A veces, se quiere trabajar con varios parámetros en grupo, o puede que no sepa cuántos parámetros aceptará finalmente una función. En JavaScript, se puede trabajar con los argumentos directamente usando la "arguments variable" que está visible dentro del cuerpo de cada función.

En TypeScript, se puede agrupar estos argumentos en una variable:

```
function buildName(firstName: string, ...restOfName: string[]) {
  return firstName + " " + restOfName.join(" ");
}

// employeeName will be "Joseph Samuel Lucas MacKinzie"
let employeeName = buildName("Joseph", "Samuel", "Lucas", "MacKinzie");
```

Los **rest parameters** se tratan como un número ilimitado de parámetros opcionales. Al pasar argumentos para un parámetro rest, se puede usar tantos como desee; incluso puede no pasar ninguno. El compilador creará un array con los argumentos pasados, con el nombre especificado después de los puntos suspensivos ( ...), lo que le permitirá usarlo en su función.

Los puntos suspensivos también se utilizan en el tipo de función con parámetros rest:

```
function buildName(firstName: string, ...restOfName: string[]) {
  return firstName + " " + restOfName.join(" ");
}

let buildNameFun: (fname: string, ...rest: string[]) => string = buildName;
```

### Overload

Permite declarar múltiples firmas para una misma función o método con distintos parámetros o tipos de retorno, respaldadas por una única implementación.

Sirve principalmente para que TypeScript asocie un tipo de retorno específico según los argumentos que pases, algo que una simple unión de tipos a veces no aclara tan bien.

#### Cómo funciona overload

- Firmas de sobrecarga: Declaras varias versiones de la función (solo tipos de entrada y salida, sin cuerpo).

- Firma de implementación: Escribes una única función real que acepta todos los casos posibles y resuelve la lógica en tiempo de ejecución.

- Compilación a JavaScript: Las sobrecargas solo existen en tiempo de tipos; al compilar a JavaScript quedan como una sola función.

Ejemplo:

```
function parsear(valor: string): number;
function parsear(valor: number): string;
function parsear(valor: string | number): number | string {
  if (typeof valor === "string") {
    return Number(valor);
  }
  return valor.toString();
}

const a = parsear("42"); // TypeScript infiere: number
const b = parsear(42);   // TypeScript infiere: string
```

### Resumen de tipar funciones

- Parámetros y retorno: Se anota el tipo de cada argumento y, opcionalmente, el del retorno con dos puntos (:):

```
function sumar(a: number, b: number): number {
  return a + b;
}
```

- Inferencia de tipos: Si no se indica el tipo de retorno, TypeScript suele deducirlo a partir de lo que devuelve la función. Si no devuelve nada, se usa **void**.

- Tipo función (firma): Se puede definir el tipo de una función completa como variable, callback o alias (type):

```
type Operacion = (x: number, y: number) => number;
const restar: Operacion = (x, y) => x - y;
```

### Por qué conviene hacerlo?

- Menos bugs en tiempo de desarrollo: Te avisa si pasas un texto donde va un número, si falta un argumento o si olvidas un return.

- Mejor autocompletado y lectura: El editor sabe qué propiedades o métodos tiene lo que entra y lo que sale, y el código queda más claro al revisarlo.

# Everyday Types - Typescript

## Arrays

sintáxis: `number[]`, funciona para cada tipo, por ejemplo: `string[]`. También puede ser `Array<number>`

## Any

se puede utilizar siempre que no se desee que un valor determinado provoque errores de comprobación de tipos.

Cuando un valor es de tipo `any`, se puede acceder a cualquiera de sus propiedades (que, a su vez, serán de tipo `any`), invocarlo como si fuera una función, asignarlo a (o desde) un valor de cualquier tipo, o prácticamente cualquier otra cosa que sea sintácticamente válida:

```
let obj: any = { x: 0 };
// None of the following lines of code will throw compiler errors.
// Using `any` disables all further type checking, and it is assumed
// you know the environment better than TypeScript.
obj.foo();
obj();
obj.bar = 100;
obj = "hello";
const n: number = obj;
```

- El tipo `any` resulta útil cuando no quiero escribir un tipo complejo solo para convencer a TypeScript de que una línea de código determinada es correcta.

- Cuando no se especifica un tipo y TypeScript no puede deducirlo a partir del contexto, el compilador suele asignar `any` por defecto.

Conviene evitar esto, ya que `any` no está sujeto a comprobación de tipos. Se recomienda usar la opción de compilación `noImplicitAny` para que cualquier `any` implícito se señale como un error.

## Functions

TypeScript permite especificar los tipos tanto de los valores de entrada como de los de salida de las funciones.

### Parameter Type Annotations

Al declarar una función, se puede añadir anotaciones de tipo después de cada parámetro para indicar qué tipos de parámetros acepta la función. Las anotaciones de tipo de los parámetros se colocan después del nombre del parámetro:

```
function greet(name: string) {
  console.log("Hello, " + name.toUpperCase() + "!!");
}
```

Cuando un parámetro tiene una anotación de tipo, los argumentos que se pasen a esa función serán verificados:

```
// Would be a runtime error if executed!
greet(42);
Argument of type 'number' is not assignable to parameter of type 'string'.
```

### Return Type Annotations

Aparecen después de la lista de parámetros

```
function getFavoriteNumber(): number {
  return 26;
}
```

### Functions Which Return Promises

```
async function getFavoriteNumber(): Promise<number> {
  return 26;
}
```

### Anonymous Functions

Son algo distintas a las declaraciones de funciones. Cuando una función aparece en un lugar donde TypeScript puede determinar cómo será llamada, a los parámetros de dicha función se les asignan tipos automáticamente.

```
const names = ["Alice", "Bob", "Eve"];

// Contextual typing for function - parameter s inferred to have type string
names.forEach(function (s) {
  console.log(s.toUpperCase());
});

// Contextual typing also applies to arrow functions
names.forEach((s) => {
  console.log(s.toUpperCase());
});
```

Aunque el parámetro `s` no contaba con una anotación de tipo, TypeScript utilizó los tipos de la función `forEach`, junto con el tipo inferido del arreglo, para determinar qué tipo tendría `s`.

Este proceso se denomina contextual typing», ya que el contexto en el que aparece la función determina el tipo que esta debería tener.

## Object types

Cualquier valor de JavaScript que tenga propiedades. Para definir un tipo de objeto, simplemente enumeramos sus propiedades y los tipos de estas.

```
function printCoord(pt: { x: number; y: number }) {
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}
printCoord({ x: 3, y: 7 });
```

### Optional Properties

Igual que en javascript, agrego un `?` al final del nombre de la propiedad.

## Union Types

El sistema de tipos de TypeScript permite crear nuevos tipos a partir de otros existentes mediante operadores.

Union type: Se forma a partir de dos o más tipos, y representa valores que pueden pertenecer a cualquiera de ellos. A cada uno de estos tipos se los llama "union's members".

Esta función puede operar tanto con strings como con números:

```
function printId(id: number | string) {
  console.log("Your ID is: " + id);
}
// OK
printId(101);
// OK
printId("202");
// Error
printId({ myID: 22342 });
Argument of type '{ myID: number; }' is not assignable to parameter of type 'string | number'.
```

**TypeScript solo permite una operación si esta es válida para todos los tipos que conforman la unión. Por ejemplo, si tienes el tipo unión `string | number`, no se puede utilizar métodos que solo estén disponibles para `string`**

La solución consiste en restringir la unión mediante código. Esta restricción (o _narrowing_) ocurre cuando TypeScript puede deducir un tipo más específico para un valor basándose en la estructura del código.

Por ejemplo, TypeScript sabe que solo un valor de tipo `string` tendrá un `typeof` igual a `"string"`:

```
function printId(id: number | string) {
  if (typeof id === "string") {
    // In this branch, id is of type 'string'
    console.log(id.toUpperCase());
  } else {
    // Here, id is of type 'number'
    console.log(id);
  }
}
```

Otro ejemplo es usar una función como Array.isArray:

```
function welcomePeople(x: string[] | string) {
  if (Array.isArray(x)) {
    // Here: 'x' is 'string[]'
    console.log("Hello, " + x.join(" and "));
  } else {
    // Here: 'x' is 'string'
    console.log("Welcome lone traveler " + x);
  }
}
```

## Type Aliases

Una manera de nombrar un object type:

```
type Point = {
  x: number;
  y: number;
};

// Exactly the same as the earlier example
function printCoord(pt: Point) {
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}

printCoord({ x: 100, y: 100 });
```

Se puede usar un type alias para asignar un nombre a cualquier tipo, no solo a un tipo de objeto. Por ejemplo, un alias de tipo puede nombrar un tipo unión:

`type ID = number | string;`

Los aliases son solo eso: alias. No se puede usar type aliases para crear versiones diferentes o distintas de un mismo tipo. Al usar un alias, es exactamente igual a que si hubiera escrito el tipo al que hace referencia. En otras palabras, aunque este código pueda parecer incorrecto, es válido según TypeScript, ya que ambos tipos son alias del mismo tipo:

```
type UserInputSanitizedString = string;

function sanitizeInput(str: string): UserInputSanitizedString {
  return sanitize(str);
}

// Create a sanitized input
let userInput = sanitizeInput(getInput());

// Can still be re-assigned with a string though
userInput = "new input";
```

## Interfaces

Otra manera de nombrar un object type:

```
interface Point {
  x: number;
  y: number;
}

function printCoord(pt: Point) {
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}

printCoord({ x: 100, y: 100 });
```

## Enums

Permite definir un valor que puede ser uno de entre un conjunto de constantes con nombre.
Ejemplo:

```
enum Direction {
  Up,
  Down,
  Left,
  Right,
}
```

```
enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT",
}
```

![Resumen de Type](image-1.png)

# React

## Componentes

## Props

## useState

## Listas

## Eventos

## useEffect

# Conceptos base --> Documento de arquitectura

# TanStack Query

Me ayuda teniendo muchos datos, como estados, por defecto. Loading, error, status. Los datos son el retorno más importante de useQuery.

Así que en vez de llamar. Query a una const, la declaro como {data} con esto le indicamos qué es lo que queremos.

Puedo pasar un {data, isFetching, refetch} para luego agregarle a un botón la función refetch() a la propiedad onClick. El isFetching lo agrego a una view para que cada vez que se esté cargando aparezca el indicador de carga.

isFetching -> se usa siempre que la función de la consulta se está ejecutando.
isPending -> se usa cuando no hay datos en caché.
isLoading -> se usa cuando se ejecuta por primera vez.

Todo se organiza en un solo hook, que es useQuery. No necesito hacer useState por cada estado como Loading, error, etc.
