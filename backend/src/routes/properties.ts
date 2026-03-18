import { Router, Request, Response } from 'express';
import { getAllProperties, getPropertyById } from '../data/db';
import { ApiResponse, Property } from '../types/index';

const router = Router();

// Get all properties
router.get('/', (_req: Request, res: Response<ApiResponse<Property[]>>) => {
  try {
    const properties = getAllProperties();
    res.json({
      success: true,
      data: properties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar propriedades',
    });
  }
});

// Get property by ID
router.get('/:id', (req: Request, res: Response<ApiResponse<Property>>) => {
  try {
    const { id } = req.params;
    const property = getPropertyById(id);

    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Propriedade não encontrada',
      });
    }

    res.json({
      success: true,
      data: property,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar propriedade',
    });
  }
});

export default router;
