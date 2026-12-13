# Usar la imagen oficial de PHP con Apache
FROM php:8.2-apache

# Instalar dependencias necesarias para las extensiones de PHP
RUN apt-get update && apt-get install -y libonig-dev

# Instalar extensiones de PHP necesarias
RUN docker-php-ext-install mbstring iconv

# Copiar los archivos de la aplicación al directorio de trabajo de Apache
COPY . /var/www/html/

# Exponer el puerto 80
EXPOSE 80
