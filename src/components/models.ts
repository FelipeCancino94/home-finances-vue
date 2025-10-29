export interface Todo {
  id: number;
  content: string;
}

export interface Meta {
  totalCount: number;
}

export interface Savings {
  id: number;
  date: string;
  category: string;
  amount: number;
  account: string;
}