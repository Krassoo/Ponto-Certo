import React from 'react';
import './About.css';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="about">
      <div className="container">
        <h2>Sobre a Ponto Certo</h2>
        <div className="about-grid">
          <div className="about-item">
            <h3>Quem Somos</h3>
            <p>A Ponto Certo é uma empresa especializada em intermediação de pontos comerciais, oferecendo soluções completas para quem deseja alugar, comprar ou vender imóveis comerciais.</p>
          </div>
          <div className="about-item">
            <h3>Nossa Missão</h3>
            <p>Conectar empresas e empreendedores aos melhores pontos comerciais do territorio nacional, facilitando negociações e expandindo oportunidades de negócio.</p>
          </div>
          <div className="about-item">
            <h3>Diferenciais</h3>
            <p>Contamos com equipe especializada, acompanhamento jurídico, suporte financeiro e análise de rentabilidade em todas as negociações.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
