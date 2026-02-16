import { Request, Response, NextFunction } from 'express';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];

    // Simple check: Must have "secret-token" as the header value
    if (authHeader !== 'secret-token') {
        return res.status(401).json({ message: 'Unauthorized: Missing or invalid token' });
    }

    next(); // Access granted
};
