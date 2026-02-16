import { Request, Response, NextFunction } from 'express';

// Note: Error handlers must have 4 arguments (err, req, res, next)
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack); // Log the error stack to console

    res.status(500).json({
        message: 'Something went wrong!',
        error: err.message || 'Internal Server Error'
    });
};
