# NutriScan - ns-app

App móvil hecha con Expo + React Native (con `expo-router`) para el proyecto NutriScan.

La app permite:

- Registro e inicio de sesión
- Ver y editar perfil
- Escanear comida desde la cámara (envía imagen al servicio scanner)
- Ver historial de comidas y detalle de cada comida
- Ver recomendaciones semanales (usa statistics/recommender)

## Requisitos

- Node.js
- npm o yarn
- Expo CLI (opcional, pero recomendado)

## Instalación

```bash
npm install
# o
yarn
```

## Variables de entorno (URLs de APIs)

Este proyecto consume 3 servicios (microservicios). Configúralos por entorno.

Crear `.env` local desde el ejemplo:

```bash
cp .env.example .env
```

Ejemplo `.env`:

```env
EXPO_PUBLIC_USERS_API_URL=http://localhost:8080
EXPO_PUBLIC_SCANNER_API_URL=http://localhost:5000
EXPO_PUBLIC_RECOMMENDER_API_URL=http://localhost:8082
```

## Configuración central de APIs

Las URLs se leen desde env vars en:

- `app/config/api.js`

Ahí están:

- `USERS_API_URL`
- `SCANNER_API_URL`
- `RECOMMENDER_API_URL`

## Ejecutar

```bash
npm run start
# o
yarn start
```

Luego abre con:

- Expo Go (Android/iOS) o
- emulador/simulador

## Estructura del proyecto

- `app/` rutas/pantallas (expo-router)
- `app/config/api.js` configuración de endpoints por entorno
- `assets/` recursos (imágenes, íconos, etc.)

## Estado del proyecto (prototipo)

Este repositorio corresponde a un **prototipo/MVP** cuyo objetivo es **probar las funciones core** de la app (navegación, pantallas principales e integración básica con los servicios).

### Pendiente

- **Sesiones y autenticación**: revisar/definir el flujo completo de inicio de sesión (uso de JWT, almacenamiento seguro del token, headers, expiración y cierre de sesión) y asegurar que todas las rutas protegidas funcionen correctamente.
