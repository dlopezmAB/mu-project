# Proyecto Full-Stack con Django, React y Next.js

Este proyecto está dockerizado y utiliza:
- **Backend**: Django (Python)
- **Frontend**: React con Next.js
- **Base de datos**: SQLite (desarrollo)
- **Contenedores**: Docker y Docker Compose

## Estructura del proyecto

```
mu/
├── backend/          # Django API
├── frontend/         # React + Next.js
├── docker-compose.yml
├── .env.example
└── README.md
```

## Funcionalidades

### Sistema de Detalle de Usuario
El proyecto incluye tres opciones para visualizar información de usuario:

1. **Opción 1 - Cards**: Vista organizada en tarjetas por secciones
2. **Opción 2 - Tabs**: Vista organizada en pestañas  
3. **Opción 3 - Dashboard**: Vista de mini dashboard

## Comandos rápidos

```bash
# Iniciar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Reconstruir imágenes
docker-compose up --build
```

## Puertos

- **Django API**: http://localhost:8000
- **Next.js Frontend**: http://localhost:3000

## Acceso

- **Frontend**: http://localhost:3000
- **API Health Check**: http://localhost:8000/api/health/ 