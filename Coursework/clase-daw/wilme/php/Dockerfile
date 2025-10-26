FROM php:8.2-apache

ARG FOLDER

# Instalar extensiones necesarias
RUN docker-php-ext-install mysqli pdo pdo_mysql

# Copiar el código fuente al contenedor
# Ajustamos la ruta relativa desde el contexto de Docker
COPY ../${FOLDER} /var/www/html/

# Dar permisos a Apache
RUN chown -R www-data:www-data /var/www/html

EXPOSE 80
