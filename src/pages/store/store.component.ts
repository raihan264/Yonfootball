import { Component, ChangeDetectionStrategy, signal, inject, computed } from '@angular/core';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductDetailComponent } from '../../components/product-detail/product-detail.component';
import { ProductService } from '../../services/product.service';
import { EFootballAccount } from '../../models/efootball-account.model';
import { PurchaseFormComponent } from '../../components/purchase-form/purchase-form.component';

@Component({
  selector: 'app-store',
  templateUrl: './store.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProductCardComponent, ProductDetailComponent, PurchaseFormComponent],
})
export class StoreComponent {
  private productService = inject(ProductService);
  
  accounts = signal<EFootballAccount[]>([]);
  selectedAccountId = signal<number | null>(null);
  purchasingAccount = signal<EFootballAccount | null>(null);

  selectedAccount = computed(() => {
    const id = this.selectedAccountId();
    if (id === null) {
      return null;
    }
    return this.accounts().find(acc => acc.id === id) ?? null;
  });
  
  otherAccounts = computed(() => {
    const id = this.selectedAccountId();
    if (id === null) {
        return [];
    }
    return this.accounts().filter(acc => acc.id !== id);
  });

  constructor() {
    this.accounts.set(this.productService.getAccounts());
  }

  onProductSelect(id: number): void {
    this.selectedAccountId.set(id);
    window.scrollTo(0, 0);
  }

  onDetailClose(): void {
    this.selectedAccountId.set(null);
  }

  onPurchaseStart(account: EFootballAccount): void {
    this.purchasingAccount.set(account);
  }

  onPurchaseCancel(): void {
    this.purchasingAccount.set(null);
  }
}
