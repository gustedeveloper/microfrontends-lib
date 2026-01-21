import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Transaction } from './interfaces/transaction.interface';

@Injectable({
  providedIn: 'root',
})
export class SharedLibService {
  private totalSubject = new BehaviorSubject<number>(0);
  public total$: Observable<number> = this.totalSubject.asObservable();

  calculateTotal(transactions: Transaction[]): void {
    const total = transactions.reduce((sum, transaction) => {
      return sum + parseFloat(transaction.amount);
    }, 0);

    this.totalSubject.next(total);
  }

  getCurrentTotal(): number {
    return this.totalSubject.value;
  }

  constructor() {}
}
