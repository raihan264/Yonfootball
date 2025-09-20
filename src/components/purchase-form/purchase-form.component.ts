import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { EFootballAccount } from '../../models/efootball-account.model';
import { CurrencyPipe } from '@angular/common';
// FIX: Removed inject and FormBuilder, and imported FormGroup and FormControl.
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-purchase-form',
  templateUrl: './purchase-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, ReactiveFormsModule],
})
export class PurchaseFormComponent {
  account = input.required<EFootballAccount>();
  close = output<void>();

  // FIX: Replaced FormBuilder with a direct FormGroup instantiation to resolve the injection error.
  // Using nonNullable ensures the form values are strongly typed.
  purchaseForm = new FormGroup({
    name: new FormControl('', { validators: [Validators.required], nonNullable: true }),
    whatsapp: new FormControl('', { validators: [Validators.required, Validators.pattern('^[0-9]*$')], nonNullable: true }),
    paymentMethod: new FormControl('DANA', { validators: [Validators.required], nonNullable: true }),
  });

  paymentMethods = ['DANA', 'GoPay', 'OVO', 'QRIS'];

  onClose(): void {
    this.close.emit();
  }

  onSubmit(): void {
    if (this.purchaseForm.invalid) {
      this.purchaseForm.markAllAsTouched();
      return;
    }

    const accountDetails = this.account();
    const formValue = this.purchaseForm.getRawValue();

    const priceFormatted = accountDetails.price.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 });

    const message = `Halo, saya ingin mengkonfirmasi pembelian:

Produk: ${accountDetails.name}
Harga: ${priceFormatted}

Nama: ${formValue.name}
No. WhatsApp: ${formValue.whatsapp}
Pembayaran: ${formValue.paymentMethod}

Mohon info selanjutnya untuk proses pembayaran. Terima kasih.`;

    const phoneNumber = '6281234567890'; // Same number from product-detail
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    this.onClose();
  }
}
