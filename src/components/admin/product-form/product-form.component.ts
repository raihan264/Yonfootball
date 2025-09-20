import { Component, ChangeDetectionStrategy, input, output, effect } from '@angular/core';
import { EFootballAccount } from '../../../models/efootball-account.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, CurrencyPipe],
})
export class ProductFormComponent {
  account = input<EFootballAccount | null>();
  save = output<Omit<EFootballAccount, 'id'> | EFootballAccount>();
  close = output<void>();

  private fb = new FormBuilder().nonNullable;
  isEditMode = false;

  productForm = this.fb.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    imageUrl: ['', Validators.required],
    status: ['Tersedia', Validators.required],
    specifications: ['', Validators.required],
  });

  constructor() {
    effect(() => {
      const currentAccount = this.account();
      if (currentAccount) {
        this.isEditMode = true;
        this.productForm.patchValue({
          ...currentAccount,
          specifications: currentAccount.specifications.join('\n'),
        });
      } else {
        this.isEditMode = false;
        this.productForm.reset({
          name: '',
          price: 0,
          imageUrl: '',
          status: 'Tersedia',
          specifications: ''
        });
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const formValue = this.productForm.getRawValue();
    const specificationsArray = formValue.specifications.split('\n').filter(spec => spec.trim() !== '');
    
    const accountData = {
      ...formValue,
      specifications: specificationsArray,
    };

    if (this.isEditMode && this.account()) {
      this.save.emit({ ...accountData, id: this.account()!.id });
    } else {
      this.save.emit(accountData);
    }
  }

  onClose(): void {
    this.close.emit();
  }
}
