import React from 'react';
import { Service } from '../types';
import './Services.css';

const SERVICES: Service[] = [
  {
    id: 0,
    title: 'Projetos Arquitetônicos',
    description: 'Validação de projetos com acompanhamento arquitetônico especializado',
    icon: '',
    remuneration: 'Remuneração: 10% do valor do projeto',
  },
  {
    id: 1,
    title: 'Financiamento de Franquias',
    description: 'Acompanhamento completo na liberação de crédito e documentação',
    icon: '',
    remuneration: 'Remuneração: 2% do valor de financiamento',
  },
  {
    id: 2,
    title: 'Locação de Lojas',
    description: 'Intermediação em locações comerciais com dados de comerciais e visitas',
    icon: '',
    remuneration: 'Remuneração: 1-3 aluguéis',
  },
  {
    id: 3,
    title: 'Execução de Obras',
    description: 'Acompanhamento de projetos construtivos com dados de empresas',
    icon: '',
    remuneration: 'Remuneração: 10% do valor da obra',
  },
  {
    id: 4,
    title: 'Venda de Franquias',
    description: 'Divulgação de pontos comerciais e atendimento a clientes',
    icon: '',
    remuneration: 'Remuneração: 20-30% do valor',
  },
  {
    id: 5,
    title: 'Cashback Energia',
    description: 'Comissionamento de serviços com 50% de participação',
    icon: '',
    remuneration: 'Remuneração: 50% do valor',
  },
];

export const Services: React.FC = () => {
  return (
    <section id="servicos" className="services">
      <div className="container">
        <h2>Nossos Serviços</h2>
        <div className="services-grid">
          {SERVICES.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-badge">{service.remuneration}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
