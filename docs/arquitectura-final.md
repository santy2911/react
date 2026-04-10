# Arquitectura Final

En este proyecto, las herramientas principales que se han usado son genéricos, uniones discriminadas, el tipo `never` y los tipos de utilidad de TypeScript. Esta documentación explica cómo estas herramientas han reducido la carga de errores en tiempo de ejecución, en comparación con un proyecto escrito en JavaScript estándar.


## Genéricos

`DataTable<T>` es el componente principal y usa genéricos para poder trabajar con cualquier tipo de dato sin perder la seguridad de tipos. Lo mismo con `useEditState<T>`.

Lo importante es que las columnas solo pueden referenciar propiedades que existan en `T`, y TypeScript lo verifica al compilar. En JavaScript no existe, si se escribe mal el nombre de una propiedad te enteras en runtime, no antes.

---

## Uniones Discriminadas

El estado de la tabla puede ser "editando" o "en reposo", y esos dos estados tienen propiedades distintas. Con una unión discriminada usando el campo `type`como diferenciador, TypeScript sabe en cada momento a qué estado corresponde el código y qué propiedades están disponibles.

---

## El tipo `never`

Se usa para asegurarse de que todos los casos posibles están cubiertos. Si en el futuro se añade un estado nuevo y se olvida manejarlo en algún `switch`, TypeScript lanza un error de compilación. Sin esto, en JavaScript ese caso simplemente se ignoraría o devolvería `undefined` sin avisar de nada.

---

## Tipos de utilidad

- `Partial<T>` se usa para los drafts de edición, cuando el usuario está editando una fila y todavía no ha rellenado todos los campos.
- `Pick<T, K>` para actualizaciones parciales, asegurando que solo se tocan campos que existen de verdad en el tipo.

