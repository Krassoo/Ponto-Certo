import React from 'react';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span className="logo-symbol">◆</span>
          <span className="logo-text">PONTO CERTO</span>
        </div>
        <ul className="nav-links">
          <li><a onClick={() => scrollToSection('inicio')} href="#inicio">Início</a></li>
          <li><a onClick={() => scrollToSection('sobre')} href="#sobre">Sobre</a></li>
          <li><a onClick={() => scrollToSection('servicos')} href="#servicos">Serviços</a></li>
          <li><a onClick={() => scrollToSection('imoveis')} href="#imoveis">Imóveis</a></li>
          <li><a onClick={() => scrollToSection('contato')} href="#contato">Contato</a></li>
        </ul>
      </div>
    </nav>
  );
};
