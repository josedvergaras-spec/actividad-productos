# Actividad formativa: CRUD de productos

Aplicación monorepo para administrar un inventario. Incluye la interfaz Angular en `frontend-angular` y la API REST Laravel en `backend-laravel`.

## Requisitos

- XAMPP con **MySQL** iniciado.
- PHP 8.3 o posterior y Composer.
- Node.js 20.19 o posterior y npm.

## 1. Preparar MySQL y Laravel

1. En XAMPP, inicia MySQL.
2. Abre `http://localhost/phpmyadmin` y crea una base de datos llamada `crud_productos` con cotejamiento `utf8mb4_unicode_ci`.
3. Abre una terminal en `backend-laravel` y configura `.env` con los datos de MySQL. La configuración inicial usa `root` sin contraseña, que es el valor habitual de XAMPP.
4. Ejecuta:

   ```powershell
   composer install
   php artisan key:generate
   php artisan migrate --seed
   php artisan serve --host=localhost --port=8000
   ```

`--seed` agrega cuatro productos de demostración. Si `root` tiene contraseña en XAMPP, actualiza `DB_PASSWORD` en `.env` antes de migrar.

## 2. Iniciar Angular

En otra terminal, desde `frontend-angular`:

```powershell
npm install
npm start
```

Abre `http://localhost:4200`. Angular consulta la API en `http://localhost:8000/api/products`; ambos servidores deben estar activos para usar el CRUD.

## Funcionalidad

- Crear, listar, filtrar, editar y eliminar productos.
- Validación en los formularios y también en la API.
- Mensajes de éxito y error, confirmación antes de eliminar y alertas de stock bajo.
- Campos: nombre, categoría, descripción, precio y unidades disponibles.

## API

| Método | Ruta | Acción |
| --- | --- | --- |
| `GET` | `/api/products` | Listar productos |
| `GET` | `/api/products/{id}` | Consultar un producto |
| `POST` | `/api/products` | Crear un producto |
| `PUT` | `/api/products/{id}` | Actualizar un producto |
| `DELETE` | `/api/products/{id}` | Eliminar un producto |

## Pruebas

```powershell
# Desde backend-laravel
php artisan test

# Desde frontend-angular
npm test -- --watch=false
```

## Entrega

- Repositorio único: [actividad-productos](https://github.com/josedvergaras-spec/actividad-productos) (creado; falta subir el commit local).
- Video de demostración: pendiente de grabar y compartir.

## Subir el proyecto

Desde la carpeta raíz del proyecto, inicia sesión en GitHub si todavía no lo has hecho:

```powershell
gh auth login --hostname github.com --git-protocol https --web --scopes public_repo
gh auth setup-git
```

Después, desde esta carpeta:

```powershell
git push -u origin main
```

El Front-End y el Back-End se subirán juntos dentro de este repositorio.
