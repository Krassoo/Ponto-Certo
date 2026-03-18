import React, { useState } from 'react';
import { ContactMessage } from '../types';
import apiService from '../services/api';
import './Contact.css';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactMessage>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const success = await apiService.sendContact(formData);

    if (success) {
      setMessage({ type: 'success', text: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } else {
      setMessage({ type: 'error', text: 'Erro ao enviar mensagem. Tente novamente.' });
    }

    setLoading(false);
  };

  return (
    <section id="contato" className="contact">
      <div className="container">
        <h2>Entre em Contato</h2>
        <div className="contact-content">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nome:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Telefone:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Assunto:</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um assunto</option>
                <option value="aluguel">Aluguel de Imóvel</option>
                <option value="compra">Compra de Imóvel</option>
                <option value="venda">Venda de Imóvel</option>
                <option value="franquia">Franquia</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Mensagem:</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Enviando...' : 'Enviar Mensagem'}
            </button>
            {message && (
              <div className={`message-alert ${message.type}`}>
                {message.text}
              </div>
            )}
          </form>
          <div className="contact-info">
            <h3>Informações</h3>
            <p><strong>Email:</strong> contato@pontocerto.com.br</p>
            <p><strong>Telefone:</strong> (11) 3000-0000</p>
            <p><strong>Endereço:</strong> São Paulo, SP - Brasil</p>
            <p><strong>Horário:</strong> Seg-Sex: 9h-18h</p>
          </div>
        </div>
      </div>
    </section>
  );
};
