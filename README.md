# Django + Vue 3 + TypeScript + PostgreSQL con Docker

Aplicación full‑stack de ejemplo que implementa un CRUD de productos utilizando:
- **Backend:** Django 4.2 con Django REST Framework (API REST)
- **Frontend:** Vue 3 (Composition API, `<script setup>`) con TypeScript y Vite
- **Base de datos:** PostgreSQL 15
- **Orquestación:** Docker Compose (3 servicios: `db`, `backend`, `frontend`)

La arquitectura separa por completo el frontend del backend; el frontend consume la API mediante Axios. Todo el entorno se levanta con un solo comando y está listo para desarrollo.

---

## Arquitectura
```text
[ Navegador (Vue en :5173) ]
|
| peticiones a http://localhost:8000/api
|
[ Backend Django (contenedor :8000) ]
|
| 
[ PostgreSQL (contenedor :5432) ]
``` 


- El **frontend** corre con Vite en modo desarrollo dentro de su contenedor y se comunica con el backend a través de la variable de entorno `VITE_API_BASE_URL`.  
- El **backend** expone una API REST con Django REST Framework y se conecta a PostgreSQL usando `psycopg2`.  
- Un **entrypoint** (`entrypoint.sh`) espera a que la base de datos esté disponible antes de ejecutar migraciones e iniciar el servidor.  

---

## Estructura del proyecto

```text
django-vue-crud/
├── backend/
│ ├── config/ # Proyecto Django (settings, urls, wsgi)
│ ├── products/ # App de productos (modelo, vistas, serializador)
│ ├── Dockerfile
│ ├── requirements.txt
│ ├── entrypoint.sh
│ └── manage.py
├── frontend/
│ ├── src/
│ │ ├── api/products.ts # Llamadas a la API con Axios
│ │ ├── components/ # Componentes Vue (ProductList, ProductForm)
│ │ ├── types/product.ts # Tipos TypeScript
│ │ └── App.vue
│ ├── Dockerfile
│ ├── .env.development
│ └── ...
├── docker-compose.yml
├── .env # Variables de entorno del backend
└── README.md
```


---

## Requisitos previos

- [Docker](https://docs.docker.com/get-docker/) y [Docker Compose](https://docs.docker.com/compose/install/) instalados.
- (Opcional) Node.js 18+ para desarrollo local del frontend sin contenedor.

---

## Configuración y puesta en marcha

### 1. Clonar el repositorio

```bash
git clone <url-del-repo> django-vue-crud
cd django-vue-crud
```

### 2. Configurar variables de entorno
El proyecto ya incluye archivos de ejemplo. Si necesitas cambiar credenciales, edita:

backend/.env (creado a partir del .env de la raíz, en realidad usamos un .env en la raíz para el compose).
Nota: El docker-compose.yml carga el archivo .env de la raíz. Asegúrate de que contenga:

```
# Django
DJANGO_SECRET_KEY=una-clave-secreta-larga-y-aleatoria
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost 127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173

# Base de datos
DB_NAME=mydb
DB_USER=myuser
DB_PASSWORD=mypassword
DB_HOST=db
DB_PORT=5432
```

- frontend/.env.development ya contiene la URL de la API:
```bash
VITE_API_BASE_URL=http://localhost:8000/api
```

### 3. Construir y levantar los contenedores

Desde la raíz del proyecto ejecuta:
```
docker-compose up --build
```
Esto construirá las imágenes (si es necesario) y levantará los tres servicios. La primera vez puede tardar unos minutos mientras descarga las dependencias.

### 4. Aplicar migraciones (si no se aplicaron automáticamente)
El entrypoint.sh ejecuta python manage.py migrate --noinput al iniciar. Si por algún motivo no lo hizo, ejecuta manualmente:
```bash
docker-compose exec backend python manage.py makemigrations products
docker-compose exec backend python manage.py migrate
```

### 5. (Opcional) Crear un superusuario para el admin de Django
```bash
docker-compose exec backend python manage.py createsuperuser
```

### Comando Útiles

|Acción | Comando |
|-------|---------|
|Levantar todos los servicios | docker-compose up |
|Levantar en segundo plano | docker-compose up -d |
|Reconstruir imágenes y levantar | docker-compose up --build |
|Detener servicios | docker-compose down |
|Ver logs de un servicio | docker-compose logs backend |
|Acceder al shell del backend | docker-compose exec backend bash |
|Acceder al shell del frontend | docker-compose exec frontend sh |
|Ejecutar comandos Django | docker-compose exec backend python manage.py |


### Acceso a la aplicación
- Frontend (Vue): http://localhost:5173

- API REST (Django): http://localhost:8000/api/products/

- Admin de Django: http://localhost:8000/admin/


### Flujo de trabajo típico
El usuario interactúa con la interfaz Vue (formularios, listados).

Vue llama a la API mediante Axios (ej. GET /api/products/, POST /api/products/).

Django REST Framework procesa la petición, valida datos y accede a PostgreSQL.

La respuesta se devuelve en JSON y Vue actualiza la UI reactivamente.


## Notas sobre el desarrollo
### Permisos de archivos en Linux
Si al editar archivos del backend obtienes un error de permisos (EACCES: permission denied), es porque los archivos creados por el contenedor pertenecen a root. Para solucionarlo, otorga la propiedad a tu usuario:
```bash
sudo chown -R $USER:$USER backend/
```

### CORS
El backend incluye django-cors-headers para permitir peticiones desde http://localhost:5173. Si cambias el puerto del frontend, actualiza CORS_ALLOWED_ORIGINS en el archivo .env de la raíz.

### Variables de entorno en Vite
Las variables que comienzan con VITE_ se exponen al cliente. La variable VITE_API_BASE_URL se usa para configurar la URL base de Axios. El archivo .env.development es leído automáticamente por Vite en desarrollo.