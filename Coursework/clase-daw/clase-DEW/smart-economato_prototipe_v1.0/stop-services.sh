#!/bin/bash

# Nombre del contenedor y del proceso
CONTAINER_NAME="smarteconomat-web"

echo "🛑 Deteniendo servicios..."

# 1. Detener y eliminar el contenedor Docker
if [ "$(docker ps -q -f name=$CONTAINER_NAME)" ]; then
  echo "🐳 Deteniendo contenedor Docker '$CONTAINER_NAME'..."
  docker stop $CONTAINER_NAME > /dev/null
  docker rm $CONTAINER_NAME > /dev/null
  echo "✅ Contenedor detenido y eliminado."
else
  echo "⚠️ No hay contenedor Docker '$CONTAINER_NAME' en ejecución."
fi

# 2. Detener el proceso de JSON Server
JSON_PID=$(pgrep -f "json-server.*smarteconomat.db.json")

if [ -n "$JSON_PID" ]; then
  echo "🧹 Deteniendo JSON Server (PID: $JSON_PID)..."
  kill "$JSON_PID"
  echo "✅ JSON Server detenido."
else
  echo "⚠️ JSON Server no está en ejecución."
fi

echo "✅ Todos los servicios han sido detenidos correctamente."
