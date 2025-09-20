import { Injectable } from '@angular/core';
import { EFootballAccount } from '../models/efootball-account.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly storageKey = 'efootball_accounts';
  private accounts: EFootballAccount[] = [];

  constructor() {
    this.loadAccountsFromStorage();
  }

  private loadAccountsFromStorage(): void {
    const storedAccounts = localStorage.getItem(this.storageKey);
    if (storedAccounts) {
      this.accounts = JSON.parse(storedAccounts);
    } else {
      this.seedInitialData();
    }
  }

  private seedInitialData(): void {
    const initialAccounts: EFootballAccount[] = [
      {
        id: 1,
        name: 'Akun Sultan Penuh Big Time',
        price: 2500000,
        imageUrl: 'https://picsum.photos/seed/sultan1/400/300',
        status: 'Tersedia',
        specifications: [
          'Full Big Time Player (Messi, Neymar, dll)',
          'Rating Tim 3100+',
          'Koin eFootball: 5000+',
          'GP: 10,000,000+',
          'Kontrak Pemain Lengkap',
        ],
      },
      {
        id: 2,
        name: 'Akun Starter Epic Booster',
        price: 550000,
        imageUrl: 'https://picsum.photos/seed/starter2/400/300',
        status: 'Tersedia',
        specifications: [
          '3 Epic Booster Players',
          'Rating Tim 2950+',
          'Koin eFootball: 1500',
          'GP: 2,000,000+',
          'Cocok untuk pemula',
        ],
      },
      {
        id: 3,
        name: 'Akun Legenda AC Milan',
        price: 1800000,
        imageUrl: 'https://picsum.photos/seed/milan3/400/300',
        status: 'Terjual',
        specifications: [
          'Skuad penuh legenda AC Milan (Maldini, Kaka, Shevchenko)',
          'Jersey Klasik AC Milan',
          'Rating Tim 3050+',
          'Koin eFootball: 2000',
          'GP: 5,000,000+',
        ],
      },
      {
        id: 4,
        name: 'Akun Timnas Argentina Juara',
        price: 1250000,
        imageUrl: 'https://picsum.photos/seed/argentina4/400/300',
        status: 'Tersedia',
        specifications: [
          'Skuad Timnas Argentina World Cup 2022',
          'Termasuk Messi Big Time',
          'Rating Tim 3000+',
          'Koin eFootball: 1000',
          'GP: 3,000,000+',
        ],
      },
      {
        id: 5,
        name: 'Akun Murah Meriah',
        price: 200000,
        imageUrl: 'https://picsum.photos/seed/murah5/400/300',
        status: 'Tersedia',
        specifications: [
          'Beberapa pemain legend',
          'Rating Tim 2800+',
          'Koin eFootball: 500',
          'GP: 1,000,000+',
          'Harga terjangkau',
        ],
      },
    ];
    this.accounts = initialAccounts;
    this.saveAccountsToStorage();
  }

  private saveAccountsToStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.accounts));
  }
  
  private generateNewId(): number {
    return this.accounts.length > 0 ? Math.max(...this.accounts.map(a => a.id)) + 1 : 1;
  }

  getAccounts(): EFootballAccount[] {
    return [...this.accounts];
  }

  getAccountById(id: number): EFootballAccount | undefined {
    return this.accounts.find(acc => acc.id === id);
  }
  
  addAccount(accountData: Omit<EFootballAccount, 'id'>): void {
    const newAccount: EFootballAccount = {
      ...accountData,
      id: this.generateNewId(),
    };
    this.accounts.push(newAccount);
    this.saveAccountsToStorage();
  }

  updateAccount(updatedAccount: EFootballAccount): void {
    const index = this.accounts.findIndex(acc => acc.id === updatedAccount.id);
    if (index !== -1) {
      this.accounts[index] = updatedAccount;
      this.saveAccountsToStorage();
    }
  }

  deleteAccount(id: number): void {
    this.accounts = this.accounts.filter(acc => acc.id !== id);
    this.saveAccountsToStorage();
  }
}