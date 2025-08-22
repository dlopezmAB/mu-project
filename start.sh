#!/bin/bash

echo "🚀 Iniciando proyecto MU - Full Stack con Django, React, Next.js y MongoDB"
echo ""

# Verificar si Docker está instalado
if ! command -v docker &> /dev/null; then
    echo "❌ Docker no está instalado. Por favor instala Docker primero."
    exit 1
fi

# Verificar si Docker Compose está instalado
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose no está instalado. Por favor instala Docker Compose primero."
    exit 1
fi

echo "✅ Docker y Docker Compose están instalados"
echo ""

# Construir e iniciar los contenedores
echo "🔨 Construyendo e iniciando contenedores..."
docker-compose up --build -d

echo ""
echo "⏳ Esperando a que los servicios estén listos..."
sleep 10

# Verificar el estado de los contenedores
echo ""
echo "📊 Estado de los contenedores:"
docker-compose ps

echo ""
echo "🎉 ¡Proyecto iniciado exitosamente!"
echo ""
echo "📱 URLs de acceso:"
echo "   Frontend (Next.js): http://localhost:3000"
echo "   Backend (Django): http://localhost:8000"
echo "   Admin Django: http://localhost:8000/admin"
echo "   API Health Check: http://localhost:8000/api/health/"
echo ""
echo "📝 Comandos útiles:"
echo "   Ver logs: docker-compose logs -f"
echo "   Detener: docker-compose down"
echo "   Reconstruir: docker-compose up --build"
echo "" 