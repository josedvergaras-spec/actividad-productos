<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Teclado mecánico',
                'category' => 'Accesorios',
                'description' => 'Teclado compacto con conexión USB.',
                'price' => 59.90,
                'stock' => 18,
            ],
            [
                'name' => 'Mouse inalámbrico',
                'category' => 'Accesorios',
                'description' => 'Mouse ergonómico con receptor USB.',
                'price' => 24.50,
                'stock' => 4,
            ],
            [
                'name' => 'Monitor 24 pulgadas',
                'category' => 'Monitores',
                'description' => 'Pantalla Full HD para oficina.',
                'price' => 189.00,
                'stock' => 7,
            ],
            [
                'name' => 'Soporte para portátil',
                'category' => 'Oficina',
                'description' => 'Soporte ajustable de aluminio.',
                'price' => 32.00,
                'stock' => 0,
            ],
        ];

        foreach ($products as $product) {
            Product::query()->firstOrCreate(
                ['name' => $product['name']],
                $product,
            );
        }
    }
}
