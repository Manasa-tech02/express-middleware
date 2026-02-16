import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { validateUser } from '../middleware/validator';

const router = Router();

// 1. Public Route (No middleware)
router.get('/public', (req: Request, res: Response) => {
    res.json({ message: 'Hello from Public Route!' });
});

// 2. Protected Route (Uses Auth Middleware)
// The middleware runs BEFORE the controller
router.get('/protected', authMiddleware, (req: Request, res: Response) => {
    res.json({ message: 'You are seeing this because you have the secret token!' });
});

// 3. Post Route (Uses Validator Middleware)
router.post('/users', validateUser, (req: Request, res: Response) => {
    const { name, email } = req.body;
    res.status(201).json({ message: `User ${name} created successfully!` });
});

// 4. Error Route (Triggering global error handler)
router.get('/error', (req: Request, res: Response) => {
    throw new Error('This is a simulated crash!');
});

export default router;
