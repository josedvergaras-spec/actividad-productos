<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_products_can_be_created_listed_updated_and_deleted(): void
    {
        $productData = [
            'name' => 'Teclado mecánico',
            'category' => 'Accesorios',
            'description' => 'Teclado compacto',
            'price' => 59.90,
            'stock' => 12,
        ];

        $this->postJson('/api/products', $productData)
            ->assertCreated()
            ->assertJsonPath('name', 'Teclado mecánico');

        $productId = $this->getJson('/api/products')
            ->assertOk()
            ->assertJsonCount(1)
            ->json('0.id');

        $this->putJson("/api/products/{$productId}", [
            ...$productData,
            'stock' => 8,
        ])->assertOk()->assertJsonPath('stock', 8);

        $this->deleteJson("/api/products/{$productId}")->assertNoContent();
        $this->getJson('/api/products')->assertOk()->assertExactJson([]);
    }

    public function test_product_input_is_validated(): void
    {
        $this->postJson('/api/products', [
            'name' => '',
            'category' => '',
            'price' => -1,
            'stock' => -1,
        ])->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'category', 'price', 'stock']);
    }
}
