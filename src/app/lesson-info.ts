// Título y descripción de cada clase.
// Se muestran en la página aunque el archivo de la lección esté vacío.

export interface LessonInfo {
  title: string;
  summary: string;
  points: string[];
}

export const lessonInfo: Record<string, LessonInfo> = {
  // 01 · Tipos básicos
  '01-tipos/01-inferencia': {
    title: 'Tipos de datos e inferencia',
    summary:
      'TypeScript puede deducir el tipo de una variable a partir de su valor (inferencia) o podemos indicarlo nosotros (anotación).',
    points: [
      'Inferencia con `let`: el tipo es general (`string`, `number`)',
      "Inferencia con `const`: el tipo es literal (`'Gotham'`)",
      'Anotaciones explícitas cuando la variable no tiene valor inicial',
      '`strict` viene activo por defecto desde TypeScript 6',
    ],
  },
  '01-tipos/02-primitivos': {
    title: 'Primitivos: boolean, number, string, bigint y symbol',
    summary:
      'Los tipos primitivos son los valores más simples de JavaScript. TypeScript los respeta y valida cada operación que hacemos con ellos.',
    points: [
      '`boolean`: verdadero o falso',
      '`number`: enteros y decimales (cuidado con la precisión y `NaN`)',
      '`string`: comillas simples, dobles y template strings',
      '`bigint` y `symbol`: menos comunes, pero también primitivos',
    ],
  },
  '01-tipos/03-any-vs-unknown': {
    title: 'any vs unknown',
    summary:
      '`any` apaga el tipado: TypeScript deja de ayudarnos. `unknown` también acepta cualquier valor, pero nos obliga a validarlo antes de usarlo.',
    points: [
      'Por qué `any` es peligroso (errores que solo aparecen en runtime)',
      '`unknown` como alternativa segura',
      'Validar con `typeof` antes de usar un valor desconocido',
    ],
  },
  '01-tipos/04-arrays-y-tuplas': {
    title: 'Arrays y tuplas',
    summary:
      'Un array es una lista de valores del mismo tipo. Una tupla es un array con cantidad y tipos fijos en cada posición.',
    points: [
      '`number[]` y `Array<string>`',
      'Arrays con varios tipos: `(string | number)[]`',
      'Tuplas, tuplas con etiquetas y tuplas `readonly`',
    ],
  },
  '01-tipos/05-enums-y-as-const': {
    title: 'Enums vs uniones de literales y as const',
    summary:
      'Los enums agrupan valores con nombre, pero generan código JavaScript. Hoy es común usar uniones de literales u objetos `as const`, que no generan nada extra.',
    points: [
      'Enums numéricos y de texto',
      "Uniones de literales: `'active' | 'inactive'`",
      'Objetos `as const` y su tipo derivado',
      'Nota: Vite trae `erasableSyntaxOnly`, que prohíbe los enums (en este proyecto lo desactivamos)',
    ],
  },
  '01-tipos/06-void-y-never': {
    title: 'void y never',
    summary:
      '`void` indica que una función no devuelve nada útil. `never` indica que una función nunca termina: lanza un error o es un ciclo infinito.',
    points: [
      'Funciones que retornan `void`',
      'Funciones que retornan `never`',
      'Diferencia entre "no devuelve nada" y "nunca termina"',
    ],
  },
  '01-tipos/07-null-y-undefined': {
    title: 'null, undefined y strictNullChecks',
    summary:
      'Con `strict` (activo por defecto) TypeScript separa `null` y `undefined` del resto de tipos y nos obliga a manejarlos.',
    points: [
      '`null`: ausencia intencional de valor',
      '`undefined`: valor que todavía no se asignó',
      'Uniones como `string | null`',
      'Manejo seguro con `?.`, `??` e `if`',
    ],
  },

  // 02 · Funciones
  '02-funciones/01-funciones-basicas': {
    title: 'Funciones básicas',
    summary:
      'Tipamos los parámetros y, si queremos, el valor que devuelve la función. TypeScript también puede inferir el tipo de retorno.',
    points: [
      'Funciones tradicionales y funciones de flecha',
      'Tipo de los parámetros y del retorno',
      'Retorno inferido',
    ],
  },
  '02-funciones/02-parametros': {
    title: 'Parámetros obligatorios, opcionales y por defecto',
    summary: 'Los parámetros controlan cómo se puede llamar a una función.',
    points: [
      'Obligatorios: se deben enviar siempre',
      'Opcionales (`?`): pueden ser `undefined`',
      'Por defecto (`= valor`): toman un valor si no se envían',
      'Los opcionales y por defecto van al final',
    ],
  },
  '02-funciones/03-parametros-rest': {
    title: 'Parámetros REST',
    summary:
      'Con `...` una función puede recibir una cantidad variable de argumentos. TypeScript los agrupa en un array tipado.',
    points: [
      'Sintaxis `...args: string[]`',
      'Combinar parámetros normales con el parámetro REST',
      'El parámetro REST siempre va al final',
    ],
  },
  '02-funciones/04-tipo-funcion': {
    title: 'Tipo función',
    summary:
      'Una variable también puede guardar una función. Su tipo describe qué parámetros recibe y qué devuelve.',
    points: [
      'Sintaxis `(a: number, b: number) => number`',
      'Asignar funciones compatibles a una variable',
      'Crear firmas reutilizables con `type`',
    ],
  },
  '02-funciones/05-sobrecarga': {
    title: 'Sobrecarga de funciones',
    summary:
      'Una función puede declarar varias firmas para devolver tipos distintos según los argumentos que recibe.',
    points: [
      'Firmas de sobrecarga (sin cuerpo)',
      'Una implementación compatible con todas las firmas',
      'Solo se puede sobrecargar con `function`, no con funciones de flecha',
    ],
  },
  '02-funciones/06-callbacks': {
    title: 'Callbacks y funciones de orden superior',
    summary:
      'Una función de orden superior recibe otra función como argumento o devuelve una función.',
    points: [
      'Tipar un callback como parámetro',
      'Callbacks que devuelven `void`',
      'Funciones que devuelven funciones',
    ],
  },

  // 03 · Objetos y tipos personalizados
  '03-objetos/01-objetos-basicos': {
    title: 'Objetos básicos',
    summary:
      'Al crear un objeto, TypeScript infiere su forma: qué propiedades tiene y el tipo de cada una.',
    points: [
      'Inferencia de la forma de un objeto',
      'No se puede cambiar el tipo de una propiedad',
      'No se pueden agregar propiedades que no existen',
    ],
  },
  '03-objetos/02-objetos-tipados': {
    title: 'Objetos con tipos específicos',
    summary: 'Podemos anotar la estructura exacta que debe tener un objeto.',
    points: [
      'Anotar un objeto en línea: `{ name: string; age: number }`',
      'Propiedades opcionales con `?`',
      'TypeScript avisa si falta una propiedad o sobra otra',
    ],
  },
  '03-objetos/03-metodos-en-objetos': {
    title: 'Métodos dentro de los objetos',
    summary:
      'Un objeto puede tener funciones como propiedades (métodos). También se tipan: parámetros y valor de retorno.',
    points: [
      'Métodos con sintaxis corta: `getName() {}`',
      'Tipar un método: `getName: () => string`',
      'Uso de `this` dentro del método',
    ],
  },
  '03-objetos/04-type-alias': {
    title: 'Tipos personalizados (type alias)',
    summary:
      'Escribir el tipo en línea en cada objeto no escala: se repite y es difícil de mantener. Con `type` creamos un tipo reutilizable con nombre.',
    points: [
      'El problema de los tipos en línea',
      'Crear un `type` y reutilizarlo',
      'Propiedades opcionales y métodos opcionales',
    ],
  },
  '03-objetos/05-opcionales-y-readonly': {
    title: 'Propiedades opcionales y readonly',
    summary:
      'Controlamos qué propiedades son obligatorias y cuáles no se pueden modificar.',
    points: [
      '`?` para propiedades opcionales',
      '`readonly` para propiedades de solo lectura',
      'Arrays de solo lectura: `readonly string[]`',
      '`readonly` solo existe en TypeScript: no congela el objeto en runtime',
    ],
  },
  '03-objetos/06-uniones': {
    title: 'Uniones de tipos',
    summary: 'Una unión (`|`) permite que un valor sea de uno u otro tipo.',
    points: [
      'Uniones entre primitivos: `string | number`',
      'Uniones con tipos personalizados',
      'Uniones de literales para valores permitidos',
    ],
  },
  '03-objetos/07-intersecciones': {
    title: 'Intersecciones',
    summary:
      'Una intersección (`&`) combina varios tipos en uno solo: el resultado debe cumplir con todos a la vez.',
    points: [
      'Combinar tipos con `&`',
      'Diferencia entre unión (uno u otro) e intersección (todos)',
    ],
  },
  '03-objetos/08-index-signatures-y-record': {
    title: 'Index signatures y Record',
    summary:
      'Sirven para tipar objetos cuyas llaves no conocemos de antemano, como un diccionario.',
    points: [
      'Index signature: `{ [key: string]: number }`',
      '`Record<Llave, Valor>`',
      '`Record` con una unión de literales obliga a definir todas las llaves',
    ],
  },

  // 04 · Narrowing y type guards
  '04-narrowing/01-que-es-narrowing': {
    title: '¿Qué es el narrowing?',
    summary:
      'Narrowing es cuando TypeScript "estrecha" un tipo amplio a uno más específico según el flujo del código (un `if`, un `return`, una comparación...).',
    points: [
      'Una unión se reduce dentro de cada rama del `if`',
      'Narrowing por veracidad (truthiness)',
      'Narrowing por igualdad',
    ],
  },
  '04-narrowing/02-typeof-instanceof-in': {
    title: 'typeof, instanceof e in',
    summary:
      'Son las validaciones nativas de JavaScript que TypeScript entiende para estrechar tipos.',
    points: [
      '`typeof`: primitivos (string, number, boolean...)',
      '`instanceof`: instancias de una clase (Date, Error...)',
      '`in`: si un objeto tiene una propiedad',
    ],
  },
  '04-narrowing/03-uniones-discriminadas': {
    title: 'Uniones discriminadas',
    summary:
      'Varios tipos comparten una propiedad común (`status`, `kind`, `type`...) con un valor literal distinto. Con ella TypeScript sabe en qué caso estamos.',
    points: [
      'Modelar estados con una propiedad discriminante',
      'Acceder solo a las propiedades que existen en cada caso',
      '`switch` sobre la propiedad discriminante',
    ],
  },
  '04-narrowing/04-type-predicates': {
    title: 'Type predicates (is) y assertion functions',
    summary:
      'Podemos crear nuestras propias validaciones y enseñarle a TypeScript qué tipo tiene un valor después de llamarlas.',
    points: [
      'Type predicate: `value is Hero`',
      'Assertion function: `asserts value is string`',
      'Desde TypeScript 5.5 el predicado se infiere en casos simples, como en `filter`',
    ],
  },
  '04-narrowing/05-chequeo-exhaustivo': {
    title: 'Chequeo exhaustivo con never',
    summary:
      'Si asignamos un valor a `never`, TypeScript avisa cuando olvidamos manejar un caso. Muy útil al agregar nuevos valores a una unión.',
    points: [
      'Usar `never` en el `default` de un `switch`',
      'Función auxiliar `assertNever`',
      'Agregar un valor nuevo a la unión y ver el error',
    ],
  },
  '04-narrowing/06-satisfies-y-as-const': {
    title: 'satisfies y as const',
    summary:
      '`satisfies` valida que un valor cumpla un tipo sin perder su tipo exacto. `as const` congela los valores como literales de solo lectura.',
    points: [
      'Diferencia entre anotar (`: Tipo`) y `satisfies Tipo`',
      '`as const` para obtener tipos literales',
      'Crear un tipo a partir de un array `as const`',
    ],
  },

  // 05 · JavaScript moderno
  '05-javascript-moderno/01-let-y-const': {
    title: 'let, const y alcance de bloque',
    summary:
      'Hoy declaramos variables con `const` por defecto y con `let` cuando necesitamos reasignarlas. `var` queda solo para código antiguo.',
    points: [
      '`const` no se puede reasignar, pero un objeto `const` sí se puede modificar',
      '`let` permite reasignar',
      'Alcance de bloque: la variable solo existe dentro de `{ }`',
    ],
  },
  '05-javascript-moderno/02-desestructuracion-objetos': {
    title: 'Desestructuración de objetos',
    summary:
      'Extrae propiedades de un objeto en variables, manteniendo sus tipos.',
    points: [
      'Extraer propiedades: `const { power } = avenger`',
      'Renombrar y valores por defecto',
      'Desestructurar en los parámetros de una función',
      'Operador rest: `...rest`',
    ],
  },
  '05-javascript-moderno/03-desestructuracion-arreglos': {
    title: 'Desestructuración de arreglos',
    summary: 'Extrae elementos de un array o tupla según su posición.',
    points: [
      'Extraer por posición',
      'Saltar elementos con comas',
      'Rest en arrays: `[first, ...others]`',
      'Con tuplas, cada variable conserva su propio tipo',
    ],
  },
  '05-javascript-moderno/04-spread-optional-nullish': {
    title: 'Spread, optional chaining y nullish coalescing',
    summary: 'Tres operadores modernos que se usan a diario con TypeScript.',
    points: [
      'Spread `...`: copiar y combinar objetos y arrays',
      'Optional chaining `?.`: acceder a algo que puede no existir',
      'Nullish coalescing `??`: valor por defecto solo para `null` o `undefined`',
      'Diferencia entre `??` y `||`',
    ],
  },
  '05-javascript-moderno/05-for-of': {
    title: 'Ciclo for...of e iteradores',
    summary:
      '`for...of` recorre los valores de cualquier colección iterable: arrays, strings, Map, Set...',
    points: [
      'Recorrer un array tipado',
      'Obtener el índice con `entries()`',
      'Recorrer un `Map`',
    ],
  },
  '05-javascript-moderno/06-async-await': {
    title: 'Promesas y async/await tipados',
    summary:
      'Una función `async` siempre devuelve una `Promise<T>`. Con `await` obtenemos el valor `T` cuando la promesa se resuelve.',
    points: [
      'Tipar el retorno: `Promise<Hero>`',
      'Esperar varias promesas con `Promise.all`',
      '`Awaited<T>` para obtener el tipo resuelto de una promesa',
    ],
  },
  '05-javascript-moderno/07-manejo-de-errores': {
    title: 'Manejo de errores tipado',
    summary:
      'En `catch`, el error es `unknown`: puede ser cualquier cosa que se haya lanzado. Antes de usarlo debemos validar su tipo.',
    points: [
      '`catch (error)` es `unknown` con `strict`',
      'Validar con `instanceof Error`',
      'Errores personalizados que extienden de `Error`',
      '`finally` se ejecuta siempre',
    ],
  },
  '05-javascript-moderno/08-clases-en-javascript': {
    title: 'Clases en JavaScript moderno',
    summary:
      'Introducción a la sintaxis de clases de JavaScript, que TypeScript extiende con tipos. Las veremos a fondo en la sección de clases.',
    points: [
      'Propiedades, constructor y métodos',
      'Valores por defecto en el constructor',
      'Herencia con `extends` y `super`',
    ],
  },

  // 06 · Clases
  '06-clases/01-clase-basica': {
    title: 'Definición de una clase básica',
    summary:
      'Una clase es un molde para crear objetos con las mismas propiedades y métodos. En TypeScript declaramos el tipo de cada propiedad.',
    points: [
      'Propiedades tipadas',
      'Constructor',
      'Métodos',
      'Crear instancias con `new`',
    ],
  },
  '06-clases/02-forma-corta-del-constructor': {
    title: 'Forma corta de asignar propiedades',
    summary:
      'Con "parameter properties" declaramos y asignamos las propiedades directamente en los parámetros del constructor.',
    points: [
      'Agregar `public`, `private` o `readonly` a un parámetro del constructor',
      'Menos código repetido que la versión larga',
      'Es sintaxis exclusiva de TypeScript: `erasableSyntaxOnly` la prohíbe (Node la rechaza al ejecutar .ts directamente)',
    ],
  },
  '06-clases/03-modificadores-de-acceso': {
    title: 'public, private, protected y #privado',
    summary:
      'Los modificadores controlan desde dónde se puede usar una propiedad o un método.',
    points: [
      '`public`: desde cualquier lugar (es el valor por defecto)',
      '`private`: solo dentro de la clase, pero únicamente en TypeScript',
      '`protected`: dentro de la clase y de sus hijas',
      '`#privado`: privacidad real de JavaScript, también en runtime',
    ],
  },
  '06-clases/04-herencia': {
    title: 'Herencia, super y extends',
    summary:
      'Una clase puede heredar propiedades y métodos de otra con `extends`.',
    points: [
      '`extends` para heredar',
      '`super()` para llamar al constructor del padre',
      '`super.metodo()` para usar un método del padre',
      'Los miembros `protected` se pueden usar en las clases hijas',
    ],
  },
  '06-clases/05-override-y-static': {
    title: 'override y miembros static',
    summary:
      '`override` indica que un método reemplaza al de la clase padre. `static` define miembros que pertenecen a la clase, no a sus instancias.',
    points: [
      'Sobrescribir métodos con `override`',
      'La opción `noImplicitOverride` obliga a escribir `override`',
      'Propiedades y métodos `static`',
    ],
  },
  '06-clases/06-getters-y-setters': {
    title: 'Getters y setters',
    summary:
      'Permiten leer y asignar una propiedad ejecutando lógica: calcular un valor o validar antes de guardarlo.',
    points: [
      '`get`: se lee como propiedad, pero ejecuta una función',
      '`set`: valida el valor antes de asignarlo',
      'Un getter sin setter es de solo lectura',
    ],
  },
  '06-clases/07-clases-abstractas': {
    title: 'Clases abstractas',
    summary:
      'Una clase abstracta sirve como base para otras clases, pero no se puede instanciar. Puede obligar a sus hijas a implementar ciertos métodos.',
    points: [
      '`abstract class`: no se puede usar `new`',
      'Métodos `abstract`: cada hija debe implementarlos',
      'Usar la clase abstracta como tipo',
    ],
  },
  '06-clases/08-constructor-privado': {
    title: 'Constructores privados (singleton)',
    summary:
      'Con un constructor privado nadie puede usar `new` fuera de la clase. Lo usamos para garantizar que exista una sola instancia (patrón singleton).',
    points: [
      '`private constructor`',
      'Un método `static` que crea o devuelve la única instancia',
      'Todas las variables apuntan al mismo objeto',
    ],
  },

  // 07 · Interfaces
  '07-interfaces/01-interfaz-basica': {
    title: 'Interfaz básica',
    summary:
      'Una interfaz define la forma que debe tener un objeto: sus propiedades, sus tipos y cuáles son opcionales.',
    points: [
      'Declarar una `interface`',
      'Propiedades opcionales',
      'Usar la interfaz como tipo de un objeto',
    ],
  },
  '07-interfaces/02-estructuras-complejas': {
    title: 'Estructuras complejas',
    summary:
      'Las interfaces se pueden anidar y combinar para describir objetos grandes.',
    points: [
      'Una interfaz dentro de otra',
      'Arrays de interfaces',
      'Separar cada estructura en su propia interfaz',
    ],
  },
  '07-interfaces/03-metodos-en-interfaces': {
    title: 'Métodos en la interfaz',
    summary:
      'Una interfaz también puede describir los métodos que debe tener un objeto.',
    points: [
      'Sintaxis de método: `getFullAddress(): string`',
      'Sintaxis de propiedad: `greet: (name: string) => string`',
      'Métodos opcionales',
    ],
  },
  '07-interfaces/04-extender-interfaces': {
    title: 'Extender interfaces y declaration merging',
    summary:
      'Una interfaz puede heredar de otras con `extends`. Además, si declaramos dos interfaces con el mismo nombre, TypeScript las fusiona.',
    points: [
      '`extends` para heredar propiedades',
      'Extender de varias interfaces a la vez',
      'Declaration merging: misma interfaz declarada dos veces',
    ],
  },
  '07-interfaces/05-interface-vs-type': {
    title: 'interface vs type',
    summary:
      'Ambos describen la forma de un objeto y casi siempre son intercambiables. Estas son las diferencias que importan en el día a día:',
    points: [
      '`interface`: se extiende con `extends` y admite declaration merging',
      '`type`: además puede ser una unión, una tupla o un primitivo',
      'Regla práctica: `interface` para objetos y clases, `type` para todo lo demás',
    ],
  },
  '07-interfaces/06-interfaces-en-clases': {
    title: 'Interfaces en las clases',
    summary:
      'Con `implements`, una clase se compromete a cumplir el contrato de una o varias interfaces.',
    points: [
      '`implements` obliga a tener las propiedades y métodos de la interfaz',
      'Implementar varias interfaces',
      'Usar la interfaz como tipo, sin depender de la clase concreta',
    ],
  },
  '07-interfaces/07-interfaces-para-funciones': {
    title: 'Interfaces para las funciones',
    summary: 'Una interfaz también puede describir la firma de una función.',
    points: [
      'Firma de llamada: `(a: number, b: number): number`',
      'Comparación con el tipo función usando `type`',
    ],
  },

  // 08 · Módulos
  '08-modulos/01-imports-y-exports': {
    title: 'Imports y exports',
    summary:
      'Con módulos ES cada archivo tiene su propio alcance. Para compartir código, un archivo lo exporta y otro lo importa.',
    points: [
      '`export` delante de una clase, función o constante',
      "`import { ... } from './archivo'`",
      'Archivos de apoyo en `08-modulos/classes` y `08-modulos/utils`',
    ],
  },
  '08-modulos/02-export-default-y-alias': {
    title: 'Export default y alias',
    summary:
      'Un módulo puede tener una exportación por defecto, además de las exportaciones con nombre. También podemos renombrar lo que importamos.',
    points: [
      "`export default` e `import powers from '...'`",
      'Renombrar con `as`: `import { Hero as Avenger }`',
      'Importar todo el módulo: `import * as math`',
    ],
  },
  '08-modulos/03-import-type': {
    title: 'import type y verbatimModuleSyntax',
    summary:
      'Los tipos desaparecen al compilar. Con `import type` dejamos claro que solo importamos tipos y que ese import se puede borrar.',
    points: [
      '`import type { Power }` para importar solo tipos',
      'Import mixto: `import { type Power, ... }`',
      '`verbatimModuleSyntax` (activo en Vite) obliga a marcar los imports de tipos',
    ],
  },
  '08-modulos/04-barrel-files': {
    title: 'Agrupar exportaciones (barrel files)',
    summary:
      'Un archivo `index.ts` puede reexportar lo de toda una carpeta. Así importamos todo desde un solo lugar.',
    points: [
      'Crear `interfaces/index.ts` con reexportaciones',
      "Importar desde la carpeta: `from './interfaces'`",
      'Para reexportar tipos usamos `export type { ... }`',
    ],
  },
  '08-modulos/05-namespaces': {
    title: 'Namespaces: qué son y por qué son legacy',
    summary:
      'Los namespaces agrupan código bajo un nombre. Nacieron antes de los módulos ES y hoy solo se ven en código antiguo o en archivos `.d.ts`.',
    points: [
      'Sintaxis `namespace Nombre { export ... }`',
      'Solo lo exportado es visible desde afuera',
      'En código nuevo usa módulos ES: cada archivo ya es un "namespace"',
      'No son sintaxis borrable: `erasableSyntaxOnly` los prohíbe',
    ],
  },

  // 09 · Genéricos
  '09-genericos/01-introduccion': {
    title: 'Introducción a los genéricos',
    summary:
      'Un genérico es un "parámetro de tipo": la función recibe un tipo además de un valor. Así escribimos código reutilizable sin perder el tipado.',
    points: [
      'El problema: con `any` la función acepta todo, pero perdemos el tipo',
      'La solución: `<T>` conserva el tipo de lo que recibimos',
    ],
  },
  '09-genericos/02-funciones-genericas': {
    title: 'Funciones genéricas',
    summary:
      'Las funciones genéricas trabajan con cualquier tipo y TypeScript deduce cuál es en cada llamada.',
    points: [
      'Sintaxis con `function` y con funciones de flecha',
      'Inferencia del tipo genérico',
      'Enviar el tipo de forma explícita: `getFirst<Villain>(...)`',
      'Varios parámetros de tipo: `<K, V>`',
    ],
  },
  '09-genericos/03-restricciones': {
    title: 'Restricciones con extends y valores por defecto',
    summary:
      'Podemos limitar qué tipos acepta un genérico y darle un tipo por defecto.',
    points: [
      '`<T extends { name: string }>`: T debe tener `name`',
      '`<K extends keyof T>`: K debe ser una llave de T',
      'Tipo por defecto: `<T = string>`',
    ],
  },
  '09-genericos/04-interfaces-y-clases-genericas': {
    title: 'Genéricos en interfaces y clases',
    summary:
      'Las interfaces y las clases también reciben parámetros de tipo. Así creamos estructuras de datos reutilizables.',
    points: [
      'Interfaz genérica: `ApiResponse<T>`',
      'Clase genérica: `Collection<T>`',
    ],
  },
  '09-genericos/05-fetch-tipado': {
    title: 'Mapear respuestas HTTP con fetch',
    summary:
      '`response.json()` devuelve `any`. Con un genérico le decimos a TypeScript qué forma esperamos que tenga la respuesta.',
    points: [
      'Interfaz con la forma de la respuesta (solo lo que usamos)',
      'Función genérica `fetchJson<T>()`',
      'Ojo: el genérico no valida nada en runtime, solo confía (lo resolvemos con Zod)',
    ],
  },
  '09-genericos/06-validar-con-zod': {
    title: 'Validar datos en runtime con Zod',
    summary:
      'Los tipos de TypeScript desaparecen al compilar. Si una API devuelve algo distinto, nadie nos avisa. Zod valida los datos en runtime y genera el tipo a partir del esquema.',
    points: [
      'Definir un esquema con `z.object()`',
      'Inferir el tipo con `z.infer<typeof Schema>`',
      '`parse()` lanza un error, `safeParse()` devuelve el resultado',
    ],
  },

  // 10 · Tipos avanzados
  '10-tipos-avanzados/01-keyof-typeof-indexed-access': {
    title: 'keyof, typeof e indexed access',
    summary:
      'Herramientas para obtener tipos a partir de valores y de otros tipos, sin escribirlos dos veces.',
    points: [
      '`typeof valor`: el tipo de una variable',
      '`keyof Tipo`: unión con las llaves de un tipo',
      "`Tipo['propiedad']`: el tipo de una propiedad (indexed access)",
    ],
  },
  '10-tipos-avanzados/02-utility-types': {
    title: 'Utility types esenciales',
    summary:
      'TypeScript incluye tipos que transforman otros tipos. Evitan duplicar interfaces casi iguales.',
    points: [
      '`Partial<T>` y `Required<T>`',
      '`Pick<T, K>` y `Omit<T, K>`',
      '`Readonly<T>` y `Record<K, V>`',
      '`ReturnType<F>` y `Parameters<F>`',
    ],
  },
  '10-tipos-avanzados/03-mapped-types': {
    title: 'Mapped types',
    summary:
      'Un mapped type recorre las llaves de otro tipo para crear uno nuevo. Así funcionan por dentro `Partial`, `Readonly` y compañía.',
    points: [
      'Sintaxis `{ [K in keyof T]: ... }`',
      'Modificadores `?` y `readonly` (y quitarlos con `-`)',
      'Crear nuestras propias versiones de utility types',
    ],
  },
  '10-tipos-avanzados/04-conditional-types': {
    title: 'Conditional types e infer',
    summary:
      'Un tipo condicional elige un tipo u otro según una condición, con la forma `T extends U ? X : Y`.',
    points: [
      'Sintaxis `T extends U ? X : Y`',
      'Distribución sobre uniones',
      '`infer` para extraer un tipo de otro',
    ],
  },
  '10-tipos-avanzados/05-template-literal-types': {
    title: 'Template literal types',
    summary:
      'Construyen tipos de texto combinando otros tipos, con la misma sintaxis de los template strings.',
    points: [
      'Combinar uniones: `${Size}-${Color}`',
      '`Capitalize`, `Uppercase` y compañía',
      'Patrones de texto: `${number}px`',
      'Generar nombres de métodos con mapped types',
    ],
  },

  // 11 · Decoradores
  '11-decoradores/01-decoradores-de-clase': {
    title: 'Decoradores de clases',
    summary:
      'Un decorador es una función que se ejecuta sobre una clase (o sus miembros) cuando se define. Aquí usamos los decoradores estándar de JavaScript.',
    points: [
      'Decoradores estándar (TS 5+) vs `experimentalDecorators` (Angular y NestJS siguen con estos)',
      'Un decorador de clase recibe la clase y un `context`',
      '`context.addInitializer` ejecuta código cuando la clase termina de definirse',
      'Vite 8 aún no los transforma: usamos el plugin de Babel (ver `vite.config.ts`)',
    ],
  },
  '11-decoradores/02-decoradores-de-fabrica': {
    title: 'Decoradores de fábrica',
    summary:
      'Una fábrica es una función que recibe argumentos y devuelve el decorador. Así podemos configurar su comportamiento.',
    points: [
      'Sintaxis `@decorador(argumentos)`',
      'La fábrica devuelve la función decoradora',
      'Aplicar el mismo decorador con distinta configuración',
    ],
  },
  '11-decoradores/03-bloquear-prototipo': {
    title: 'Ejemplo: bloquear el prototipo',
    summary:
      'Un decorador de clase práctico: sellar la clase y su prototipo para que nadie les agregue propiedades desde afuera.',
    points: [
      '`Object.seal()` sobre la clase y su prototipo',
      'Sellar dentro de `context.addInitializer`: los decoradores estándar todavía agregan `Symbol.metadata` a la clase después de ejecutarse',
      'Verificar con `Object.isSealed()`',
      '`Reflect.set()` devuelve `false` si no pudo agregar la propiedad',
    ],
  },
  '11-decoradores/04-decoradores-de-metodos': {
    title: 'Decoradores de métodos',
    summary:
      'Un decorador de método recibe el método original y puede devolver uno nuevo que lo envuelve: ideal para logging, validaciones o medir tiempos.',
    points: [
      'Recibir el método original y el `context`',
      'Devolver una función que llama al original con `.call(this, ...)`',
      'Fábrica de decoradores para validar argumentos',
      'Varios decoradores sobre el mismo método',
    ],
  },
  '11-decoradores/05-decoradores-de-campos-y-accessor': {
    title: 'Decoradores de campos y accessor',
    summary: 'Los decoradores estándar también funcionan sobre propiedades.',
    points: [
      'Decorador de campo: puede transformar el valor inicial',
      '`accessor`: crea un getter y un setter automáticos',
      'Decorador de `accessor`: intercepta las lecturas y escrituras',
    ],
  },
};
