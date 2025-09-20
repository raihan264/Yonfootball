import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { EFootballAccount } from '../../models/efootball-account.model';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, NgOptimizedImage, ProductCardComponent],
})
export class ProductDetailComponent {
  account = input.required<EFootballAccount>();
  otherAccounts = input.required<EFootballAccount[]>();
  
  close = output<void>();
  productSelected = output<number>();
  purchase = output<EFootballAccount>();

  get whatsappLink(): string {
    const priceFormatted = this.account().price.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 });
    const message = encodeURIComponent(`Halo, saya tertarik dengan akun "${this.account().name}" seharga ${priceFormatted}. Apakah masih tersedia?`);
    // Ganti dengan nomor WhatsApp Anda
    const phoneNumber = '6281234567890'; 
    return `https://wa.me/${phoneNumber}?text=${message}`;
  }

  onCloseClicked(): void {
    this.close.emit();
  }

  onProductClicked(id: number): void {
    this.productSelected.emit(id);
  }

  onPurchaseClicked(): void {
    this.purchase.emit(this.account());
  }
}