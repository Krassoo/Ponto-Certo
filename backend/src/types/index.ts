export interface Property {
  id: string;
  name: string;
  type: 'Aluga' | 'Venda' | 'Franquia' | 'Outro';
  location: string;
  area: number;
  description: string;
  price: number;
  createdAt: Date;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt?: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
