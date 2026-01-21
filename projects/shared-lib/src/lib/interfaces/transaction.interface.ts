export interface Transaction {
  id: string;
  date: string;
  concept: string;
  remitter: string;
  amount: string;
  status: 'pending' | 'processed';
  destination: 'cuenta principal' | 'cuenta ahorro' | 'tarjeta credito';
}

export interface DetailRow {
  label: string;
  value: string | number;
  type?: 'text' | 'currency' | 'date';
}

export interface PaginatedResponse {
  data: Transaction[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  balance: number;
}
