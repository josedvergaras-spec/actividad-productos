# API del inventario

API REST para el CRUD de productos, desarrollada con Laravel y MySQL de XAMPP.

## Repositorio

Este proyecto forma parte del repositorio [actividad-productos](https://github.com/josedvergaras-spec/actividad-productos), junto con `frontend-angular`.

## Requisitos

- PHP 8.3 o posterior con `pdo_mysql`.
- Composer.
- MySQL iniciado desde XAMPP.

## Instalación

1. Crea la base de datos `crud_productos` desde phpMyAdmin.
2. Copia `.env.example` a `.env` y ajusta `DB_USERNAME` y `DB_PASSWORD` según la instalación local de MySQL.
3. Ejecuta:

   ```powershell
   composer install
   php artisan key:generate
   php artisan migrate --seed
   php artisan serve --host=localhost --port=8000
   ```

La siembra opcional inicial se ejecuta con `php artisan db:seed` y agrega productos de ejemplo. La API queda disponible en `http://localhost:8000/api/products`. CORS permite el origen local `http://localhost:4200`.

## Rutas

| Método | Ruta | Acción |
| --- | --- | --- |
| `GET` | `/api/products` | Listar productos |
| `GET` | `/api/products/{id}` | Consultar un producto |
| `POST` | `/api/products` | Crear un producto |
| `PUT` | `/api/products/{id}` | Actualizar un producto |
| `DELETE` | `/api/products/{id}` | Eliminar un producto |

Los campos `name`, `category`, `price` y `stock` son obligatorios. `description` es opcional. Laravel responde con errores de validación HTTP `422`.

## Pruebas

```powershell
php artisan test
```
