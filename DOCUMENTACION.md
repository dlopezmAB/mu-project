# 📚 Documentación del Proyecto MU

## 🏗️ Arquitectura del Proyecto

Este proyecto implementa una arquitectura full-stack moderna con las siguientes tecnologías:

### Backend (Django)
- **Framework**: Django 4.0.10
- **API**: Django REST Framework
- **Base de datos**: SQLite (para desarrollo)
- **Servidor**: Gunicorn
- **CORS**: django-cors-headers

### Frontend (React + Next.js)
- **Framework**: Next.js 14
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **UI**: Componentes React modernos

### Infraestructura
- **Contenedores**: Docker
- **Orquestación**: Docker Compose
- **Red**: Red personalizada para comunicación entre servicios

## 📁 Estructura del Proyecto

```
mu/
├── backend/                 # Backend Django
│   ├── Dockerfile          # Imagen Docker para Django
│   ├── requirements.txt    # Dependencias Python
│   ├── manage.py          # Script de gestión Django
│   ├── mu_project/        # Configuración principal Django
│   │   ├── settings.py    # Configuración del proyecto
│   │   ├── urls.py        # URLs principales
│   │   ├── wsgi.py        # Configuración WSGI
│   │   └── asgi.py        # Configuración ASGI
│   └── api/               # Aplicación API
│       ├── models.py      # Modelos de datos
│       ├── views.py       # Vistas de la API
│       ├── serializers.py # Serializers para REST
│       ├── urls.py        # URLs de la API
│       └── admin.py       # Configuración del admin
├── frontend/              # Frontend Next.js
│   ├── Dockerfile         # Imagen Docker para Next.js
│   ├── package.json       # Dependencias Node.js
│   ├── next.config.js     # Configuración Next.js
│   ├── tailwind.config.ts # Configuración Tailwind
│   ├── postcss.config.js  # Configuración PostCSS
│   ├── tsconfig.json      # Configuración TypeScript
│   └── app/               # Aplicación Next.js
│       ├── globals.css    # Estilos globales
│       ├── layout.tsx     # Layout principal
│       ├── page.tsx       # Página principal
│       └── components/    # Componentes React
├── docker-compose.yml     # Configuración Docker Compose
├── .env.example          # Variables de entorno de ejemplo
└── README.md             # Documentación del proyecto
```

## 🚀 Funcionalidades

### Sistema de Detalle de Usuario
El proyecto incluye tres opciones para visualizar información de usuario:

1. **Opción 1 - Cards**: Vista organizada en tarjetas por secciones
2. **Opción 2 - Tabs**: Vista organizada en pestañas
3. **Opción 3 - Dashboard**: Vista de mini dashboard

### Componentes Reutilizables
- **UserDetailCard**: Tarjetas para mostrar secciones de información
- **InfoGrid**: Grid para mostrar pares clave-valor
- **ActivityTimeline**: Timeline de actividades del usuario
- **TechnicalInfo**: Información técnica con funcionalidad expandir/colapsar
- **ProfileCard**: Tarjetas para perfiles laborales
- **TabNavigation**: Navegación por pestañas

## 🗄️ Base de Datos

### SQLite (Desarrollo)
- **Archivo**: `db.sqlite3`
- **Ubicación**: `backend/db.sqlite3`
- **Uso**: Base de datos local para desarrollo

## 🔌 API Endpoints

### Endpoints Básicos
- `GET /api/` - Información de la API
- `GET /api/health/` - Health check

## 🎨 Frontend

### Tecnologías Utilizadas
- **Next.js 14**: Framework React con App Router
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Framework de estilos
- **React Hooks**: Estado y efectos

### Características
- ✅ Interfaz moderna y responsiva
- ✅ Gestión de estado con React Hooks
- ✅ Diseño con Tailwind CSS
- ✅ Tipado con TypeScript
- ✅ Tres opciones de visualización de datos

## 🐳 Docker

### Servicios
- **Backend**: Django en puerto 8000
- **Frontend**: Next.js en puerto 3000

### Comandos Útiles

```bash
# Iniciar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Ver logs específicos
docker-compose logs -f backend
docker-compose logs -f frontend

# Detener todos los servicios
docker-compose down

# Reconstruir imágenes
docker-compose up --build

# Ejecutar comandos dentro de contenedores
docker-compose exec backend python manage.py createsuperuser
docker-compose exec frontend npm run build

# Ver estado de contenedores
docker-compose ps
```

## 🔒 Seguridad

### Configuraciones de Seguridad
- CORS configurado para desarrollo
- Django CSRF protection habilitado
- Validación de datos en frontend

### Para Producción
1. Cambiar `DEBUG=False`
2. Configurar `SECRET_KEY` segura
3. Configurar base de datos de producción (PostgreSQL/MySQL)
4. Configurar CORS apropiadamente
5. Configurar variables de entorno seguras

## 📝 Notas de Desarrollo

### Hot Reload
El proyecto incluye configuraciones para hot reload en Docker:
- `WATCHPACK_POLLING=true`
- `CHOKIDAR_USEPOLLING=true`

### Estilos
- Uso de CSS variables personalizadas para colores
- Sistema de colores consistente con `vibrant-green`
- Componentes reutilizables con Tailwind CSS

## 🚧 Estado del Proyecto

- ✅ Backend Django funcional
- ✅ Frontend Next.js funcional
- ✅ Sistema de detalle de usuario implementado
- ✅ Docker y Docker Compose configurados
- ✅ Hot reload funcionando
- ✅ Componentes reutilizables creados
- ✅ Tres opciones de visualización implementadas 