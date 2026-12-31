# Front-End del inventario

Interfaz en Angular para administrar productos conectada a la API de Laravel.

## Repositorio

Este proyecto forma parte del repositorio [actividad-productos](https://github.com/josedvergaras-spec/actividad-productos), junto con `backend-laravel`.

## Requisitos e inicio

Con el servidor Laravel activo en `http://localhost:8000`, ejecuta:

```powershell
npm install
npm start
```

Abre `http://localhost:4200`. La URL de la API se configura en `src/app/products/product.service.ts`.

## Funcionalidad

- Consultar y filtrar productos.
- Crear y actualizar productos con validación de campos.
- Eliminar productos con confirmación.
- Mostrar mensajes de éxito o error y alertas de stock bajo.

## Pruebas

```powershell
npm test -- --watch=false
```
