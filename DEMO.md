# 🎬 Cinema Tickets System - Demo

## 📋 Usuarios de Prueba

Puedes crear tus propios usuarios o usar estos ejemplos:

### 🎬 Espectador VIP (User)
- **Email**: `vip@cinema.com`
- **Rol**: User
- **Permisos**: Ver cartelera, obtener tickets, crear tickets, ver mis tickets

### 🎥 Staff de Cine (Operator)
- **Email**: `staff@cinema.com`
- **Rol**: Operator
- **Permisos**: Ver cartelera, editar tickets, cambiar disponibilidad, gestionar comentarios

### 👑 Director de Cine (Admin)
- **Email**: `director@cinema.com`
- **Rol**: Admin
- **Permisos**: Todas las funcionalidades incluyendo gestión de usuarios y eliminación

## 🎮 Flujo de Prueba Recomendado

### 1. **Registro de Usuarios**
1. Ve a la página de registro
2. Crea usuarios con diferentes roles
3. Observa cómo cambia el tema según el rol

### 2. **Crear Tickets (User/Admin)**
1. Inicia sesión como User o Admin
2. Ve a "Solicitar Ticket"
3. Crea tickets con diferentes categorías
4. Observa los tickets en "Mis Tickets"

### 3. **Gestionar Tickets (Operator/Admin)**
1. Inicia sesión como Operator o Admin
2. Ve a la cartelera
3. Edita tickets (cambia título, descripción, categoría)
4. Cambia la disponibilidad con el toggle
5. Ve los comentarios de cada ticket

### 4. **Sistema de Comentarios**
1. Abre un ticket desde la cartelera
2. Agrega comentarios como cualquier usuario
3. Como Operator/Admin, edita o elimina comentarios
4. Observa cómo se muestra el rol de cada usuario

### 5. **Obtener Tickets (User/Admin)**
1. Inicia sesión como User o Admin
2. Ve a la cartelera
3. Haz clic en "Obtener" en cualquier ticket disponible
4. Verifica que aparece en "Mis Tickets"

### 6. **Gestión de Usuarios (Admin)**
1. Inicia sesión como Admin
2. Ve a "Usuarios"
3. Observa la información de todos los usuarios
4. Nota que es solo lectura (modo visualización)

## 🎨 Características Visuales a Observar

### 1. **Diseño de Tickets**
- Bordes perforados superior e inferior
- Fondo con gradiente según el rol
- Efecto de código de barras
- Animaciones suaves

### 2. **Temas por Rol**
- **User**: Colores rojos y ámbar
- **Operator**: Colores púrpuras e índigo
- **Admin**: Colores dorados y ambar

### 3. **Notificaciones Toast**
- Aparecen en la esquina superior derecha
- Diferentes colores según el tipo de mensaje
- Se cierran automáticamente después de 3 segundos

### 4. **Filtros de Cartelera**
- Botón de filtros en la esquina superior derecha
- Filtra por categorías (Películas, Series, Estrenos, Eventos)
- Indicador visual de la categoría seleccionada

## 🔧 Funcionalidades Técnicas

### 1. **Autenticación en Tiempo Real**
- Persistencia de sesión con localStorage
- Actualización automática del estado de autenticación
- Protección de rutas según el rol

### 2. **Firestore en Tiempo Real**
- Lectura y escritura de datos en tiempo real
- Actualización automática de la interfaz
- Gestión de estados de carga

### 3. **Responsive Design**
- Adaptable a diferentes tamaños de pantalla
- Grid responsivo para tickets
- Menú de navegación adaptable

### 4. **Animaciones**
- Fade in al cargar componentes
- Hover effects en botones y tarjetas
- Animaciones de entrada/salida de notificaciones

## 🎯 Casos de Uso Específicos

### Para User/Espectador VIP:
1. **Explorar la cartelera**: Ver todos los eventos disponibles
2. **Obtener tickets**: Hacer clic en "Obtener" para adquirir tickets
3. **Ver mis tickets**: Revisar los tickets que has obtenido
4. **Crear tickets**: Solicitar nuevos eventos o reportar problemas
5. **Comentar**: Participar en las discusiones de los tickets

### Para Operator/Staff:
1. **Gestionar cartelera**: Editar información de eventos
2. **Controlar disponibilidad**: Activar/desactivar tickets
3. **Moderar comentarios**: Editar o eliminar comentarios inapropiados
4. **Ver detalles**: Acceder a la vista completa de cada ticket

### Para Admin/Director:
1. **Control total**: Todas las funcionalidades de Operator
2. **Gestión de usuarios**: Ver todos los usuarios registrados
3. **Eliminar tickets**: Remover eventos de la cartelera
4. **Supervisión**: Monitorear todas las actividades del sistema

## 📊 Métricas y Estadísticas

El sistema incluye:
- Contador de tickets en "Mis Tickets"
- Contador total de usuarios (Admin)
- Indicadores de disponibilidad
- Badges de rol en comentarios

## 🔒 Seguridad

- Autenticación con Firebase Auth
- Reglas de seguridad de Firestore configuradas
- Validación de permisos en el frontend
- Protección contra accesos no autorizados

## 🚀 Optimización

- Lazy loading de componentes
- Caché de datos en localStorage
- Animaciones optimizadas con CSS
- Imágenes y recursos comprimidos

## 📱 Compatibilidad

- Chrome (recomendado)
- Firefox
- Safari
- Edge
- Dispositivos móviles (responsive)

## 🎉 Experimenta el Sistema

1. **Regístrate** con diferentes roles
2. **Explora** todas las funcionalidades
3. **Crea contenido** (tickets, comentarios)
4. **Interactúa** con otros usuarios
5. **Descubre** todos los detalles del diseño cinematográfico

---

🍿 **¡Disfruta de la experiencia cinematográfica!** 🎬