# Imagen base oficial de Nginx
FROM nginx:latest

# Eliminamos el contenido por defecto de Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copiamos todos los archivos del proyecto al directorio web de Nginx
COPY . /usr/share/nginx/html

# Exponemos el puerto 80
EXPOSE 80

# Iniciamos Nginx en primer plano
CMD ["nginx", "-g", "daemon off;"]
