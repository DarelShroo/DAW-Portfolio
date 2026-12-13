# Referencia Rápida Completa de Promise y Fetch en JavaScript (Español)

## Promesas
Una `Promise` es un objeto que representa la eventual finalización o fallo de una operación asíncrona.

### Crear una Promesa
```javascript
const miPromesa = new Promise((resolve, reject) => {
  // Operación asíncrona
  if (/* operación exitosa */) {
    resolve(valor); // Éxito
  } else {
    reject(error); // Fallo
  }
});
```

### Estados de una Promesa
- **Pendiente**: Estado inicial, ni cumplida ni rechazada.
- **Cumplida**: La operación se completó con éxito.
- **Rechazada**: La operación falló.

### Métodos de Instancia de Promesas
- `.then(onFulfilled, onRejected)`: Maneja estados cumplidos o rechazados.
  ```javascript
  miPromesa.then(
    (resultado) => { /* manejar éxito */ },
    (error) => { /* manejar error */ }
  );
  ```
- `.catch(onRejected)`: Maneja errores.
  ```javascript
  miPromesa.catch((error) => { /* manejar error */ });
  ```
- `.finally(onFinally)`: Se ejecuta sin importar el resultado.
  ```javascript
  miPromesa.finally(() => { /* limpieza */ });
  ```

### Encadenamiento de Promesas
```javascript
miPromesa
  .then((resultado) => resultado + 1)
  .then((nuevoResultado) => console.log(nuevoResultado))
  .catch((error) => console.error(error));
```

### Métodos Estáticos de Promesas
- `Promise.all(iterable)`: Resuelve cuando **todas** las promesas se cumplen, o rechaza con el primer error.
  ```javascript
  Promise.all([promesa1, promesa2]).then((valores) => { /* [resultado1, resultado2] */ });
  ```
- `Promise.allSettled(iterable)`: Resuelve cuando **todas** las promesas se resuelven o rechazan, devolviendo un arreglo de objetos con el estado y valor/razón.
  ```javascript
  Promise.allSettled([promesa1, promesa2]).then((resultados) => {
    // resultados: [{status: 'fulfilled', value: val}, {status: 'rejected', reason: err}]
  });
  ```
- `Promise.any(iterable)`: Resuelve con el **primer valor cumplido**, ignora rechazos a menos que todas fallen (devuelve `AggregateError`).
  ```javascript
  Promise.any([promesa1, promesa2]).then((valor) => { /* primer valor cumplido */ });
  ```
- `Promise.race(iterable)`: Resuelve o rechaza con el **primer resultado** (cumplido o rechazado).
  ```javascript
  Promise.race([promesa1, promesa2]).then((valor) => { /* primer resultado */ });
  ```
- `Promise.resolve(valor)`: Devuelve una promesa resuelta con el valor dado.
  ```javascript
  Promise.resolve('Éxito').then((valor) => console.log(valor)); // 'Éxito'
  ```
- `Promise.reject(razón)`: Devuelve una promesa rechazada con la razón dada.
  ```javascript
  Promise.reject('Error').catch((error) => console.error(error)); // 'Error'
  ```

### Ejemplo de Promise.any
```javascript
const promesa1 = Promise.reject('Error 1');
const promesa2 = new Promise((resolve) => setTimeout(() => resolve('Éxito 2'), 200));
const promesa3 = new Promise((resolve) => setTimeout(() => resolve('Éxito 3'), 100));

Promise.any([promesa1, promesa2, promesa3])
  .then((valor) => console.log(valor)) // 'Éxito 3' (la más rápida)
  .catch((error) => console.error('Error:', error.errors)); // AggregateError si todas fallan
```

### Ejemplo de Promise.race
```javascript
const promesa1 = new Promise((resolve) => setTimeout(() => resolve('Éxito 1'), 200));
const promesa2 = new Promise((_, reject) => setTimeout(() => reject('Error 2'), 100));

Promise.race([promesa1, promesa2])
  .then((valor) => console.log(valor))
  .catch((error) => console.error(error)); // 'Error 2' (primer resultado)
```

### Ejemplo de Promise.allSettled
```javascript
const promesa1 = Promise.resolve('Éxito 1');
const promesa2 = Promise.reject('Error 2');

Promise.allSettled([promesa1, promesa2]).then((resultados) => {
  console.log(resultados);
  // [{status: 'fulfilled', value: 'Éxito 1'}, {status: 'rejected', reason: 'Error 2'}]
});
```

## Fetch API
La función `fetch()` es una forma moderna de realizar solicitudes HTTP.

### Solicitud Fetch Básica
```javascript
fetch('https://api.example.com/data')
  .then((respuesta) => respuesta.json())
  .then((datos) => console.log(datos))
  .catch((error) => console.error('Error:', error));
```

### Fetch con Opciones
```javascript
fetch('https://api.example.com/data', {
  method: 'POST', // GET, POST, PUT, DELETE, etc.
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer token'
  },
  body: JSON.stringify({ clave: 'valor' }) // Para POST/PUT
})
  .then((respuesta) => respuesta.json())
  .then((datos) => console.log(datos))
  .catch((error) => console.error('Error:', error));
```

### Objeto de Respuesta
- `.json()`: Analiza el cuerpo de la respuesta como JSON.
- `.text()`: Devuelve el cuerpo como texto.
- `.status`: Código de estado HTTP (ej., 200, 404).
- `.ok`: Booleano que indica si el estado está entre 200-299.
- `.headers`: Objeto con las cabeceras de la respuesta.
  ```javascript
  fetch('https://api.example.com/data').then((respuesta) => {
    console.log(respuesta.headers.get('Content-Type')); // ej., 'application/json'
  });
  ```

### Manejo de Errores
```javascript
fetch('https://api.example.com/data')
  .then((respuesta) => {
    if (!respuesta.ok) {
      throw new Error(`¡Error HTTP! Estado: ${respuesta.status}`);
    }
    return respuesta.json();
  })
  .then((datos) => console.log(datos))
  .catch((error) => console.error('Error de fetch:', error));
```

### Async/Await con Fetch
```javascript
async function obtenerDatos() {
  try {
    const respuesta = await fetch('https://api.example.com/data');
    if (!respuesta.ok) throw new Error('La respuesta de la red no fue ok');
    const datos = await respuesta.json();
    console.log(datos);
  } catch (error) {
    console.error('Error de fetch:', error);
  }
}
obtenerDatos();
```

### Abortar una Solicitud Fetch
```javascript
const controlador = new AbortController();
const señal = controlador.signal;

fetch('https://api.example.com/data', { signal })
  .then((respuesta) => respuesta.json())
  .then((datos) => console.log(datos))
  .catch((error) => {
    if (error.name === 'AbortError') {
      console.log('Solicitud abortada');
    } else {
      console.error('Error de fetch:', error);
    }
  });

// Abortar la solicitud
controlador.abort();
```

### Ejemplo Combinado: Fetch con Promise.any
```javascript
const servidores = [
  'https://api1.example.com/data',
  'https://api2.example.com/data',
  'https://api3.example.com/data'
];

Promise.any(servidores.map((url) => fetch(url).then((res) => res.json())))
  .then((datos) => console.log('Primeros datos:', datos))
  .catch((error) => console.error('Error:', error.errors));
```

### Ejemplo Combinado: Fetch con Promise.race
```javascript
const promesasFetch = servidores.map((url) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error('Fallo en la solicitud');
    return res.json();
  })
);

Promise.race(promesasFetch)
  .then((datos) => console.log('Primer resultado:', datos))
  .catch((error) => console.error('Error:', error));
```