import { Request, Response } from 'express';

export const getHealth = (_req: Request, res: Response): void => {
  res.json({
    status: 'OK',
    endpoint: 'Health endpoint',
  });
};

export default getHealth;
