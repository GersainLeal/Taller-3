# 🧪 Taller: Módulos en Angular

- Este proyecto fue generado utilizando [Angular CLI](https://github.com/angular/angular-cli) 20.3.14.

- El objetivo del taller es practicar la creación y organización de módulos y componentes en una aplicación Angular.

## 📋 Requisitos Previos

Antes de iniciar, asegúrate de tener instaladas las siguientes herramientas:

- Node.js
- npm
- Angular CLI
- Git
- Visual Studio Code

Puedes verificar Angular CLI en consola con: ```ng version```

## ▶️ Iniciar el Proyecto en Modo Desarrollo

Sigue estos pasos para ejecutar el proyecto localmente:

### 1️⃣ Abrir la consola

Ubícate en la raíz del proyecto (donde se encuentra el archivo package.json).

### 2️⃣ Instalar dependencias

```npm i```

### 3️⃣ Ejecutar el proyecto

```npm run start``` o ```ng serve```

### 4️⃣ Abrir en el navegador

Cuando el servidor esté en ejecución, abre un navegador y accede a: `http://localhost:4200/`


## 🧪 Pruebas Unitarias

El proyecto utiliza Jest para la ejecución de pruebas unitarias.

### ▶️ Ejecutar pruebas una sola vez

```npm run test```

### 🔁 Ejecutar pruebas en modo watch

Este modo vuelve a ejecutar las pruebas cada vez que se detecta un cambio en el código.

```npm run test:watch```

### 🔁 Ejecutar coverage de pruebas

Este modo permite ejecutar todas las pruebas unitarias del proyecto y generar un reporte de cobertura, el cual muestra qué porcentaje del código fuente está siendo validado por las pruebas.

```npm run test:coverage```

### 📘 Generar documentación con Compodoc

Este modo permite generar la documentación técnica del proyecto a partir de los comentarios JSDoc en el código fuente, facilitando la visualización de la API del Design System y sus componentes.

El comando genera un sitio estático con la documentación del proyecto, incluyendo componentes, interfaces, tipos, módulos y diagramas de dependencias.

```npm run compodoc```

## ⚙️ Generación de Archivos con Angular CLI
A continuación se presentan los comandos más utilizados para generar módulos y componentes.

### 📦 Generar un módulo con archivo de rutas

```ng g m [ruta]/[nombre-modulo] --routing```

#### Ejemplo:

```ng g m modules/users --routing```

#### Archivos Generados

```
src/app/modules/users
├──users.module.ts
└──users-routing.module.ts
```

### 🧩 Generar un componente (con carpeta propia)

```ng g c [ruta]/[nombre-componente] --standalone=false```

#### Ejemplo:

```ng g c modules/users/components/table-users --standalone=false```

#### Archivos Generados

```
src/app/modules/users/components/table-users/
├── table-users.html
├── table-users.scss
├── table-users.spec.ts
└── table-users.ts
```

### 📄 Generar un componente sin carpeta (--flat)

```ng g c [ruta]/[nombre-componente] --standalone=false --flat```

#### Ejemplo:

```ng g c modules/users/components/table-users/table-users.component --standalone=false --flat```

#### Archivos Generados

```
src/app/modules/users/components/table-users/
├──table-users.component.html
├──table-users.component.scss
├──table-users.component.spec.ts
└──table-users.component.ts
```

### 🎓 Observaciones Importantes

- En este taller NO se utilizan componentes standalone
- Todos los componentes deben pertenecer a un NgModule
- Mantener una estructura clara favorece la escalabilidad y mantenibilidad
- Usar Angular CLI evita errores de configuración manual

## 🌐 Sección 2 (Malla Extra - Consumo de APIs)

Se agregaron dos módulos adicionales consumiendo APIs públicas reales con `HttpClient`:

	- Ruta: `/countries`
	- API: `https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,cca2`
	- Servicio: `CountriesService`
	- Página principal: `ListCountriesComponent`
	- Tabla: `TableCountriesComponent`

	- Ruta: `/games`
	- API: `https://api.codetabs.com/v1/proxy?quest=https://www.freetogame.com/api/games`
	- Servicio: `GamesService`
	- Página principal: `ListGamesComponent`
	- Tabla: `TableGamesComponent`

## ✅ Sección 1 (Modularidad con Angular)

Se crearon dos módulos independientes adicionales para cumplir la rúbrica base de modularidad:

- **OrdersModule**
	- Ruta: `/orders`
	- Archivo de rutas: `src/app/modules/orders/orders-routing-module.ts`
	- Servicio: `OrdersService`
	- Fuente de datos Core: `src/app/core/config/orders.config.ts`
	- Interfaz: `src/app/modules/orders/interfaces/orders.interface.ts`
	- Página principal: `ListOrdersComponent`
	- Tabla: `TableOrdersComponent`

- **SuppliersModule**
	- Ruta: `/suppliers`
	- Archivo de rutas: `src/app/modules/suppliers/suppliers-routing-module.ts`
	- Servicio: `SuppliersService`
	- Fuente de datos Core: `src/app/core/config/suppliers.config.ts`
	- Interfaz: `src/app/modules/suppliers/interfaces/suppliers.interface.ts`
	- Página principal: `ListSuppliersComponent`
	- Tabla: `TableSuppliersComponent`


### 🧩 Tipado de respuestas API

Las interfaces de ambos módulos fueron definidas siguiendo el formato de estructuras que genera Quicktype, para tipar correctamente las respuestas JSON:

- `src/app/modules/countries/interfaces/countries.interface.ts`
- `src/app/modules/games/interfaces/games.interface.ts`

### ✅ Navegación

El `Navbar` incluye acceso directo a los 4 módulos:

- Usuarios
- Productos
- Países
- Juegos

## 📝 Cambios realizados

Se realizaron ajustes para cumplir los criterios de evaluación del taller, especialmente en documentación técnica y estabilidad de pruebas.

### 📚 Documentación técnica (Compodoc)

- Se agregaron bloques JSDoc en `countries` y `games` siguiendo el mismo estilo de documentación usado en `users` y `products`.
- Se documentaron:
	- Servicios
	- Componentes contenedores
	- Componentes de tabla
	- Páginas principales
	- Interfaces y propiedades
- Objetivo: elevar la cobertura de documentación y cumplir el mínimo exigido en el taller.

### ✅ Pruebas unitarias

- Se corrigieron los tests de tabla de `countries` y `games` en su configuración de `TestBed` para incluir `SharedModule`.
- Estado actual de pruebas:
	- `20` suites pasadas de `20`
	- `68` tests pasados de `68`

### 🔁 Comandos de verificación

```bash
npm run test -- --runInBand --watch=false
npm run compodoc
```