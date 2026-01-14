import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { mockTransactions, Transaction } from '../interfaces';

@Injectable({
  providedIn: 'root',
})
export class BalanceService {
  private totalSubject = new BehaviorSubject<number>(0);
  public total$: Observable<number> = this.totalSubject.asObservable();

  constructor() {
    this.initializeBalance();
  }

  private initializeBalance(): void {
    const total = this.calculateTotal(mockTransactions);
    this.totalSubject.next(total);
  }

  private calculateTotal(transactions: Transaction[]): number {
    return transactions
      .filter((tx) => tx.status === 'Processed')
      .reduce((sum, tx) => sum + parseFloat(tx.amount), 0);
  }

  updateBalance(transactions: Transaction[]): void {
    const total = this.calculateTotal(transactions);
    this.totalSubject.next(total);
  }

  getCurrentTotal(): number {
    return this.totalSubject.value;
  }
}
