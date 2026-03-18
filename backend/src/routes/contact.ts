import { Router, Request, Response } from 'express';
import { addContact } from '../data/db';
import { ApiResponse, ContactMessage } from '../types/index';

const router = Router();

// Submit contact form
router.post('/', (req: Request, res: Response<ApiResponse<ContactMessage>>) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validação básica
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({
        success: false,
        error: 'Todos os campos são obrigatórios',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Email inválido',
      });
    }

    const contactData: ContactMessage = {
      name,
      email,
      phone,
      subject,
      message,
    };

    const newContact = addContact(contactData);

    res.status(201).json({
      success: true,
      data: newContact,
      message: 'Mensagem enviada com sucesso!',
    });
  } catch (error) {
    console.error('Erro ao processar contato:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao enviar mensagem',
    });
  }
});

export default router;
