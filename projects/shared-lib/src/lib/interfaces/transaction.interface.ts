export interface Transaction {
  id: string;
  date: string;
  concept: string;
  remitter: string;
  amount: string;
  status: 'Pending' | 'Processed';
  destination: 'Cuenta principal' | 'Cuenta ahorro' | 'Tarjeta crédito';
}

export interface DetailRow {
  label: string;
  value: string | number;
  type?: 'text' | 'currency' | 'date';
}
