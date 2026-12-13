#!/bin/bash

# Ruta al archivo db.json (ajústala si está en otro sitio)
DB_PATH="$(dirname "$0")/db/smarteconomat.db.json"

# Puerto para JSON Server
PORT=3000

# Nombre de la imagen y contenedor Docker
IMAGE_NAME="prototype-smarteconomat"
CONTAINER_NAME="smarteconomat-web"

# Directorio del proyecto (raíz del front)
PROJECT_DIR="$(dirname "$0")"

echo "🚀 Iniciando JSON Server..."
echo "📂 Base de datos: $DB_PATH"
echo "🌐 Puerto: $PORT"

# Iniciar JSON Server en segundo plano
nohup json-server --watch "$DB_PATH" --port "$PORT" > json-server.log 2>&1 &
echo "✅ JSON Server corriendo en segundo plano (log: json-server.log)"

echo "🐳 Construyendo imagen Docker (solo primera vez o si cambias el Dockerfile)..."
docker build -t $IMAGE_NAME .

# Si ya hay un contenedor corriendo con el mismo nombre, eliminarlo
if [ "$(docker ps -aq -f name=$CONTAINER_NAME)" ]; then
  echo "🧹 Eliminando contenedor previo..."
  docker rm -f $CONTAINER_NAME
fi

echo "🚢 Levantando contenedor Nginx con volumen activo..."
docker run -d \
  -p 8080:80 \
  --name $CONTAINER_NAME \
  -v "$PROJECT_DIR":/usr/share/nginx/html \
  $IMAGE_NAME

echo "✅ Contenedor '$CONTAINER_NAME' ejecutándose en http://localhost:8080"
echo "✅ JSON Server ejecutándose en http://localhost:$PORT"
echo "🔄 Los cambios locales en '$PROJECT_DIR' se reflejarán automáticamente dentro del contenedor."
