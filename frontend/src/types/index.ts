export interface Property {
  id: string;
  name: string;
  type: 'Aluga' | 'Venda' | 'Franquia' | 'Outro';
  location: string;
  area: number;
  description: string;
  price: number;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  remuneration: string;
}
