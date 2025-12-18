# 🎬 Cinema Tickets System

Sistema de gestión de tickets con diseño cinematográfico, implementado con React y Firebase.

## ✨ Características

### 🎨 Diseño Cinematográfico
- **Colores temáticos**: Dorados, rojos y negros
- **Diseño de tickets** con bordes perforados decorativos
- **Temas por rol**:
  - 🎬 **User (Espectador VIP)**: Rojo/ámbar
  - 🎥 **Operator (Staff de Cine)**: Púrpura/índigo
  - 👑 **Admin (Director de Cine)**: Dorado/ámbar

### 🔐 Sistema de Autenticación
- Login/registro con Firebase Auth
- Gestión de roles (User, Operator, Admin)
- Persistencia de sesión
- Protección de rutas por rol

### 🎫 Gestión de Tickets
- **CRUD completo** de tickets
- **Categorías**: Películas, Series, Estrenos, Eventos
- **Filtros** por categoría
- **Sistema de disponibilidad** (toggle on/off)
- **Obtención de tickets** por usuarios

### 💬 Sistema de Comentarios
- Comentarios en tiempo real
- Interacciones ordenadas cronológicamente
- Edición/eliminación de comentarios (Operator/Admin)
- Visualización de autor y rol

### 👥 Gestión de Usuarios (Admin)
- Vista de todos los usuarios
- Información detallada (email, UID, rol, fecha de registro)
- Modo solo lectura
- Badges de rol con iconos

### 🔔 Notificaciones
- Toast notifications para todas las acciones
- Mensajes de éxito/error descriptivos
- Animaciones suaves

## 🚀 Tecnologías Utilizadas

- **React 18** con hooks
- **Firebase** (Auth, Firestore)
- **Tailwind CSS** para estilos
- **Lucide React** para iconos
- **ES6+** con sintaxis moderna

## 📦 Instalación

1. **Clonar el proyecto**
```bash
git clone <url-del-repositorio>
cd cinema-tickets-system
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar Firebase**
Crear un proyecto en [Firebase Console](https://console.firebase.google.com/) y obtener las credenciales.

Actualizar la configuración en `src/App.js`:
```javascript
const firebaseConfig = {
  apiKey: "tu-api-key",
  authDomain: "tu-auth-domain",
  projectId: "tu-project-id",
  storageBucket: "tu-storage-bucket",
  messagingSenderId: "tu-messaging-sender-id",
  appId: "tu-app-id",
  measurementId: "tu-measurement-id"
};
```

4. **Configurar Firestore Database**
En Firebase Console:
- Crear una base de datos Firestore
- Configurar las siguientes colecciones:
  - `users`: Para almacenar información de usuarios
  - `tickets`: Para almacenar los tickets
  - `interactions`: Para almacenar comentarios

5. **Configurar Authentication**
En Firebase Console:
- Habilitar Authentication
- Activar el método "Email/Password"
- Configurar las políticas de seguridad según necesites

6. **Ejecutar el proyecto**
```bash
npm start
```

El proyecto se abrirá en [http://localhost:3000](http://localhost:3000).

## 🔐 Permisos por Rol

| Funcionalidad | User | Operator | Admin |
|---------------|------|----------|-------|
| Ver Cartelera | ✅ | ✅ | ✅ |
| Obtener Ticket | ✅ | ❌ | ✅ |
| Mis Tickets | ✅ | ❌ | ✅ |
| Crear Ticket | ✅ | ❌ | ✅ |
| Editar Ticket | ❌ | ✅ | ✅ |
| Switch Disponibilidad | ❌ | ✅ | ✅ |
| Eliminar Ticket | ❌ | ❌ | ✅ |
| Ver Usuarios | ❌ | ❌ | ✅ (Solo lectura) |
| Agregar Comentario | ✅ | ✅ | ✅ |
| Editar/Eliminar Comentario | ❌ | ✅ | ✅ |

## 🎨 Componentes Principales

### CinemaTicket
Componente decorativo con bordes perforados que simula un ticket de cine:
- Bordes perforados superior e inferior
- Fondo con gradiente según el rol
- Efecto de código de barras
- Animaciones suaves

### AuthScreen
Pantalla de autenticación con:
- Diseño cinematográfico
- Login/registro en un mismo componente
- Selección de rol en registro
- Validaciones y mensajes de error

### TicketSystem
Componente principal que gestiona:
- Estado de la aplicación
- Navegación por roles
- CRUD de tickets
- Sistema de comentarios
- Gestión de usuarios

## 📱 Navegación

La aplicación tiene diferentes vistas según el rol del usuario:

### Todos los roles:
- **Cartelera**: Vista principal con todos los tickets
- **Logo, info usuario, botón salir**: Siempre visibles

### User/Admin:
- **Mis Tickets**: Tickets obtenidos por el usuario
- **Solicitar Ticket**: Formulario para crear nuevos tickets

### Admin:
- **Usuarios**: Gestión de usuarios (solo lectura)

## 🔧 Estructura de Datos

### Users Collection
```javascript
{
  uid: "user-uid",
  email: "user@example.com",
  role: "user|operator|admin",
  created_at: timestamp
}
```

### Tickets Collection
```javascript
{
  title: "Título del ticket",
  description: "Descripción detallada",
  ticket_type: "peliculas|series|estrenos|eventos",
  status: "open|closed",
  created_by: "user-uid",
  created_by_email: "user@example.com",
  created_at: timestamp,
  source_ticket_id: "id-del-ticket-original" // Solo para tickets obtenidos
}
```

### Interactions Collection
```javascript
{
  ticketId: "id-del-ticket",
  message: "Contenido del comentario",
  author: "user@example.com",
  authorRole: "user|operator|admin",
  created_at: timestamp
}
```

## 🎯 Funcionalidades Avanzadas

### Filtros de Cartelera
- Filtrar por categoría (Películas, Series, Estrenos, Eventos)
- Toggle de disponibilidad para Operator/Admin
- Búsqueda visual con badges de estado

### Sistema de Comentarios
- Interfaz de chat en tiempo real
- Edición de comentarios con doble clic
- Indicadores visuales de rol
- Formateo de fecha amigable

### Notificaciones Toast
- Animaciones de entrada/salida
- Colores según tipo (éxito, error, warning)
- Auto-cierre después de 3 segundos
- Mensajes descriptivos y amigables

## 🎨 Personalización

### Temas por Rol
Los temas están definidos en el objeto `themes`:

```javascript
const themes = {
  user: {
    primary: "from-gray-900 via-red-900 to-black",
    secondary: "bg-red-600",
    // ... más propiedades
  },
  operator: {
    // ... propiedades del operador
  },
  admin: {
    // ... propiedades del admin
  }
}
```

### Iconos
Usando Lucide React, puedes agregar más iconos:
```javascript
import { NewIcon } from 'lucide-react'
```

## 🔒 Seguridad

- Autenticación con Firebase Auth
- Reglas de seguridad de Firestore
- Validación de roles en el frontend
- Protección de rutas por permisos

## 🚀 Despliegue

Para desplegar en producción:

1. **Build del proyecto**
```bash
npm run build
```

2. **Desplegar**
Puedes desplegar en:
- Firebase Hosting
- Netlify
- Vercel
- GitHub Pages

## 📝 Notas Importantes

- Asegúrate de configurar correctamente las reglas de seguridad de Firestore
- Los usuarios admin deben ser creados manualmente en la base de datos
- El sistema está diseñado para ser responsive y funcional en dispositivos móviles
- Se recomienda usar HTTPS en producción

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👤 Autor

Tu nombre - [@tu_usuario](https://github.com/tu_usuario)

---

🎬 **¡Disfruta del sistema de gestión de tickets más cinematográfico!** 🍿