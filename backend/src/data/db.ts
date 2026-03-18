import { Property, ContactMessage } from '../types/index';

export const properties: Property[] = [
  {
    id: '1',
    name: 'Loja Commercial Center Imirim',
    type: 'Aluga',
    location: 'Imirim, São Paulo - SP',
    area: 150,
    description: 'Loja comercial moderna em shopping center com grande fluxo de pessoas',
    price: 5000,
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Ponto Comercial Centro',
    type: 'Venda',
    location: 'Centro, São Paulo - SP',
    area: 200,
    description: 'Ponto comercial em zona de alto movimento, ideal para varejo',
    price: 800000,
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Franquia Fast Food Tatuapé',
    type: 'Franquia',
    location: 'Tatuapé, São Paulo - SP',
    area: 120,
    description: 'Ponto pronto para franquia de fast food com clientela estabelecida',
    price: 450000,
    createdAt: new Date(),
  },
  {
    id: '4',
    name: 'Sala Comercial Vila Mariana',
    type: 'Aluga',
    location: 'Vila Mariana, São Paulo - SP',
    area: 80,
    description: 'Sala comercial em edifício moderno com toda infraestrutura',
    price: 3500,
    createdAt: new Date(),
  },
  {
    id: '5',
    name: 'Loja Pinturas Zona Leste',
    type: 'Venda',
    location: 'Zona Leste, São Paulo - SP',
    area: 180,
    description: 'Loja comercial em zona de desenvolvimento com grande potencial',
    price: 600000,
    createdAt: new Date(),
  },
];

export const contacts: ContactMessage[] = [];

export const getPropertyById = (id: string): Property | undefined => {
  return properties.find((p) => p.id === id);
};

export const getAllProperties = (): Property[] => {
  return properties;
};

export const addContact = (contact: ContactMessage): ContactMessage => {
  const newContact: ContactMessage = {
    id: Date.now().toString(),
    ...contact,
    createdAt: new Date(),
  };
  contacts.push(newContact);
  console.log('Novo contato recebido:', newContact);
  return newContact;
};
