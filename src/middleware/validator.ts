import { Request, Response, NextFunction } from 'express';

export const validateUser = (req: Request, res: Response, next: NextFunction) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: 'Validation Error: Name and Email are required.' });
    }

    next();
};
