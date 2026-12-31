import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, ProductPayload } from './products/product.model';
import { ProductService } from './products/product.service';

interface ProductForm {
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
}

interface ApiError {
  errors?: Record<string, string[]>;
  message?: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  templateUrl: './products-page.html',
})
export class App implements OnInit, OnDestroy {
  private readonly productService = inject(ProductService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private feedbackTimeout?: ReturnType<typeof setTimeout>;

  protected products: Product[] = [];
  protected loading = true;
  protected saving = false;
  protected searchTerm = '';
  protected categoryFilter = 'all';
  protected showForm = false;
  protected editingId: number | null = null;
  protected draft = this.emptyDraft();
  protected feedback: { type: 'success' | 'error'; text: string } | null = null;

  protected get categories(): string[] {
    return [...new Set(this.products.map((product) => product.category))].sort();
  }

  protected get filteredProducts(): Product[] {
    const search = this.searchTerm.trim().toLocaleLowerCase();

    return this.products.filter((product) => {
      const matchesCategory =
        this.categoryFilter === 'all' || product.category === this.categoryFilter;
      const matchesSearch =
        !search ||
        [product.name, product.category, product.description ?? ''].some((value) =>
          value.toLocaleLowerCase().includes(search),
        );

      return matchesCategory && matchesSearch;
    });
  }

  protected get inventoryValue(): number {
    return this.products.reduce(
      (total, product) => total + Number(product.price) * product.stock,
      0,
    );
  }

  protected get unitsInStock(): number {
    return this.products.reduce((total, product) => total + product.stock, 0);
  }

  protected get lowStockCount(): number {
    return this.products.filter((product) => product.stock <= 5).length;
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  ngOnDestroy(): void {
    if (this.feedbackTimeout) {
      clearTimeout(this.feedbackTimeout);
    }
  }

  protected loadProducts(): void {
    this.loading = true;
    this.productService.list().subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        this.loading = false;
        this.showFeedback('error', this.errorMessage(error));
        this.changeDetector.markForCheck();
      },
    });
  }

  protected openNewProduct(): void {
    this.editingId = null;
    this.draft = this.emptyDraft();
    this.showForm = true;
  }

  protected editProduct(product: Product): void {
    this.editingId = product.id;
    this.draft = {
      name: product.name,
      category: product.category,
      description: product.description ?? '',
      price: Number(product.price),
      stock: product.stock,
    };
    this.showForm = true;
  }

  protected closeForm(): void {
    if (!this.saving) {
      this.showForm = false;
    }
  }

  protected saveProduct(): void {
    if (this.saving) {
      return;
    }

    const payload: ProductPayload = {
      name: this.draft.name.trim(),
      category: this.draft.category.trim(),
      description: this.draft.description.trim() || null,
      price: Number(this.draft.price),
      stock: Number(this.draft.stock),
    };
    const productId = this.editingId;
    const request =
      productId === null
        ? this.productService.create(payload)
        : this.productService.update(productId, payload);

    this.saving = true;
    request.subscribe({
      next: (product) => {
        this.products =
          productId === null
            ? [product, ...this.products]
            : this.products.map((item) => (item.id === product.id ? product : item));
        this.saving = false;
        this.showForm = false;
        this.showFeedback(
          'success',
          productId === null ? 'Producto creado correctamente.' : 'Cambios guardados.',
        );
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        this.saving = false;
        this.showFeedback('error', this.errorMessage(error));
        this.changeDetector.markForCheck();
      },
    });
  }

  protected deleteProduct(product: Product): void {
    if (!window.confirm(`¿Eliminar "${product.name}"? Esta acción no se puede deshacer.`)) {
      return;
    }

    this.productService.delete(product.id).subscribe({
      next: () => {
        this.products = this.products.filter((item) => item.id !== product.id);
        this.showFeedback('success', 'Producto eliminado correctamente.');
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        this.showFeedback('error', this.errorMessage(error));
        this.changeDetector.markForCheck();
      },
    });
  }

  protected formatNumber(value: number | string): string {
    return new Intl.NumberFormat('es-CO', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(value) || 0);
  }

  protected dismissFeedback(): void {
    if (this.feedbackTimeout) {
      clearTimeout(this.feedbackTimeout);
    }
    this.feedback = null;
  }

  private emptyDraft(): ProductForm {
    return { name: '', category: '', description: '', price: 0, stock: 0 };
  }

  private showFeedback(type: 'success' | 'error', text: string): void {
    if (this.feedbackTimeout) {
      clearTimeout(this.feedbackTimeout);
    }
    this.feedback = { type, text };
    this.feedbackTimeout = setTimeout(() => {
      this.feedback = null;
      this.changeDetector.markForCheck();
    }, 5000);
  }

  private errorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'No se pudo conectar con el servidor. Verifica que Laravel esté iniciado.';
      }

      const apiError = error.error as ApiError;
      const validationMessage = apiError.errors
        ? Object.values(apiError.errors).flat()[0]
        : undefined;

      return validationMessage ?? apiError.message ?? 'Ocurrió un error al procesar la solicitud.';
    }

    return 'Ocurrió un error inesperado.';
  }
}
