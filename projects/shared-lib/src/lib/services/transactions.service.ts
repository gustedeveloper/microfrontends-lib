import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaginatedResponse } from '../interfaces/transaction.interface';

@Injectable({
  providedIn: 'root',
})
export class TransactionsService {
  private apiUrlUser = 'http://localhost:3000/user';
  private apiUrlTransactions = 'http://localhost:3000/transactions';

  constructor(private http: HttpClient) {}

  getUserTransactions(
    userId: string,
    page: number = 1,
    limit: number = 5,
  ): Observable<PaginatedResponse> {
    return this.http.get<PaginatedResponse>(
      `${this.apiUrlTransactions}/${userId}?page=${page}&limit=${limit}`,
    );
  }
}
