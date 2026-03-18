import React, { useState, useEffect } from 'react';
import { Property } from '../types';
import apiService from '../services/api';
import './Properties.css';

export const Properties: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    setLoading(true);
    const data = await apiService.getProperties();
    setProperties(data);
    setLoading(false);
  };

  const handleInterested = (propertyName: string) => {
    const messageField = document.getElementById('message') as HTMLTextAreaElement;
    const subject = document.getElementById('subject') as HTMLSelectElement;
    
    if (messageField && subject) {
      messageField.value = `Gostaria de mais informações sobre o ponto comercial: ${propertyName}`;
      subject.value = 'aluguel';
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getIcon = (type: string) => {
    const icons: Record<string, string> = {
      'Aluga': '🏪',
      'Venda': '🏢',
      'Franquia': '📍',
      'Outro': '🏗️'
    };
    return icons[type] || '🏢';
  };

  return (
    <section id="imoveis" className="properties">
      <div className="container">
        <h2>Pontos Comerciais Disponíveis</h2>
        <div className="properties-grid">
          {loading ? (
            <p className="loading">Carregando pontos comerciais...</p>
          ) : properties.length === 0 ? (
            <p className="loading">Nenhum ponto comercial disponível no momento.</p>
          ) : (
            properties.map((property) => (
              <div key={property.id} className="property-card">
                <div className="property-image">{getIcon(property.type)}</div>
                <div className="property-content">
                  <span className="property-type">{property.type}</span>
                  <h3>{property.name}</h3>
                  <p><strong>Localização:</strong> {property.location}</p>
                  <p><strong>Área:</strong> {property.area} m²</p>
                  <p><strong>Descrição:</strong> {property.description}</p>
                  <div className="property-price">
                    R$ {property.price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <button 
                    className="cta-button" 
                    onClick={() => handleInterested(property.name)}
                  >
                    Interessado
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
