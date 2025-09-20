import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { EFootballAccount } from '../../models/efootball-account.model';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  // FIX: Added OnPush change detection for performance.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FIX: Imported CurrencyPipe and NgOptimizedImage for use in the template.
  imports: [CurrencyPipe, NgOptimizedImage],
})
export class ProductCardComponent {
  account = input.required<EFootballAccount>();
}
