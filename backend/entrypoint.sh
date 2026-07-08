#!/bin/bash
set -e

# Espera hasta que la base de datos esté disponible
echo "Esperando a PostgreSQL..."
while ! nc -z $DB_HOST $DB_PORT; do
  sleep 0.5
done
echo "PostgreSQL disponible"

# Aplica migraciones
python manage.py migrate --noinput

# Ejecuta el comando pasado (por defecto runserver)
exec "$@"