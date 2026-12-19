# Pre-entrega 1 – Administrador de servicios

## Descripción del proyecto

Aplicación desarrollada con Node.js para administrar servicios de estética facial y masajes.

El proyecto permite realizar operaciones CRUD (Crear, Leer, Actualizar y Eliminar) sobre los servicios, además de consultar y filtrar información por disponibilidad, profesional y categoría.

## Tecnologías utilizadas

- Node.js
- JavaScript (ES Modules)
- dotenv

## Instalación

1. Clonar o descargar el repositorio.
2. Abrir una terminal en la carpeta del proyecto.
3. Instalar las dependencias:

```bash
npm install
```

## Ejecución

Para iniciar el servidor:

```bash
npm start
```

Este comando ejecuta el archivo `src/server.js`.

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto.

Ejemplo:

```env
PORT=8080
```

También se incluye un archivo `.env.example` como referencia para configurar las variables necesarias.

## Recurso: services

El recurso `services` representa los servicios ofrecidos por el establecimiento, organizados en dos categorías:

- Estética facial
- Masajes

### Estructura de un servicio

Cada servicio contiene las siguientes propiedades:

| Propiedad | Tipo | Descripción |
|---|---|---|
| `id` | Number | Identificador único del servicio. |
| `name` | String | Nombre del servicio. |
| `description` | String | Descripción del servicio. |
| `duration` | Number | Duración en minutos. |
| `price` | Number | Precio del servicio. |
| `category` | String | Categoría del servicio. |
| `available` | Boolean | Indica si el servicio está habilitado para reservar. |
| `professional` | String | Profesional que realiza el servicio. |

### Ejemplo de un servicio

```json
{
  "id": 1,
  "name": "Limpieza facial",
  "description": "Limpieza facial profunda",
  "duration": 60,
  "price": 25000,
  "category": "Estética facial",
  "available": true,
  "professional": "María"
}
```

## Métodos de ServiceManager

La clase `ServiceManager` administra el array de servicios y proporciona los siguientes métodos:

### 1. getServices()

Devuelve todos los servicios

```javascript
manager.getServices();
```

### 2. addService(serviceData)

Agrega un nuevo servicio al array.

Realiza validaciones de campos obligatorios, tipos de datos, duración y precio. El identificador se genera automáticamente.

```javascript
manager.addService({
  name: "Limpieza facial",
  description: "Limpieza facial profunda",
  duration: 60,
  price: 25000,
  category: "Estética facial",
  available: true,
  professional: "María"
});
```

### 3. getServiceById(id)

Busca y devuelve un servicio según su identificador. Si no existe, lanza un error.

```javascript
manager.getServiceById(1);
```

### 4. updateService(id, updatedData)

Actualiza las propiedades de un servicio existente según su ID. Permite modificar parcialmente sus datos.

```javascript
manager.updateService(1, {
  price: 30000,
  duration: 75
});
```

### 5. deleteService(id)

Elimina un servicio del array según su ID y devuelve el objeto eliminado.

```javascript
manager.deleteService(1);
```

### 6. getServicesAvailable(true || false)

Devuelve un array con todos los servicios que tienen `available: true` o `available: false`.

```javascript
manager.getServicesAvailable(true);
```

```javascript
manager.getServicesAvailable(false);
```

### 7. getServicesByProfessional(professional)

Devuelve los servicios asociados a un profesional determinado.

```javascript
manager.getServicesByProfessional("María");
```

### 8. getServicesByCategory(category)

Devuelve los servicios que pertenecen a una categoría específica.

```javascript
manager.getServicesByCategory("Estética facial");
```

## Manejo de errores

Los métodos utilizan `throw new Error()` para informar situaciones como:

- Campos obligatorios faltantes.
- Tipos de datos incorrectos.
- Valores de duración o precio no válidos.
- Servicios inexistentes.
- Propiedades no permitidas durante una actualización.

Los errores pueden capturarse mediante bloques `try...catch`.

## Ejemplo de prueba

```javascript
const probar = (titulo, fn) => {
  try {
    console.log(titulo, fn());
  } catch (error) {
    console.log(titulo, error.message);
  }
};

probar("Alta de servicio", () => manager.addService({
  name: "Masaje relajante",
  description: "Masaje corporal relajante",
  duration: 60,
  price: 28000,
  category: "Masajes",
  available: true,
  professional: "Laura"
}));

probar("Buscar servicio", () => manager.getServiceById(1));

probar("Filtrar por categoría", () =>
  manager.getServicesByCategory("Masajes")
);

probar("Actualizar servicio", () =>
  manager.updateService(1, { price: 30000 })
);

probar("Eliminar servicio", () =>
  manager.deleteService(1)
);
```
