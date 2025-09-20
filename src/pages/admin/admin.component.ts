import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { EFootballAccount } from '../../models/efootball-account.model';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { ProductFormComponent } from '../../components/admin/product-form/product-form.component';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, NgOptimizedImage, ProductFormComponent],
})
export class AdminComponent {
  private productService = inject(ProductService);
  private authService = inject(AuthService);
  // FIX: Explicitly type the injected Router to resolve a type inference issue.
  private router: Router = inject(Router);

  accounts = signal<EFootballAccount[]>([]);
  showFormModal = signal(false);
  editingAccount = signal<EFootballAccount | null>(null);

  constructor() {
    this.loadAccounts();
  }

  loadAccounts(): void {
    this.accounts.set(this.productService.getAccounts());
  }

  onAddProduct(): void {
    this.editingAccount.set(null);
    this.showFormModal.set(true);
  }

  onEditProduct(account: EFootballAccount): void {
    this.editingAccount.set(account);
    this.showFormModal.set(true);
  }
  
  onDeleteProduct(id: number): void {
      if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
          this.productService.deleteAccount(id);
          this.loadAccounts();
      }
  }

  onFormSave(accountData: Omit<EFootballAccount, 'id'> | EFootballAccount): void {
    if ('id' in accountData) {
      this.productService.updateAccount(accountData);
    } else {
      this.productService.addAccount(accountData);
    }
    this.onFormClose();
    this.loadAccounts();
  }

  onFormClose(): void {
    this.showFormModal.set(false);
    this.editingAccount.set(null);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
