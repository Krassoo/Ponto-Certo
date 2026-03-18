import React from 'react';
import './Hero.css';

interface HeroProps {
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  const handleExplore = () => {
    const element = document.getElementById('imoveis');
    element?.scrollIntoView({ behavior: 'smooth' });
    onExploreClick?.();
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        <h1>A solução para quem precisa</h1>
        <h2 className="hero-highlight">ALUGAR • COMPRAR • VENDER</h2>
        <p className="hero-subtitle">ou participar de negociações de PONTOS COMERCIAIS</p>
        <p className="hero-text">Promovemos a ligação direta entre pontos comerciais e as marcas em todo o território nacional</p>
        <button className="cta-button" onClick={handleExplore}>
          Explorar Pontos Comerciais
        </button>
      </div>
    </section>
  );
};
