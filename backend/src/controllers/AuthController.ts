import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';

const authService = new AuthService();

export class AuthController {
    async register(req: Request, res: Response): Promise<void> {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                res.status(400).json({ message: 'Email and password are required.' });
                return;
            }
            const user = await authService.register(email, password);
            res.status(201).json({ message: 'User registered successfully', userId: user.id });
        } catch (error: any) {
            if (error.code === '23505') { // PostgreSQL unique violation error code
                res.status(409).json({ message: 'Email already exists.' });
            } else {
                res.status(500).json({ message: 'Server error', error: error.message });
            }
        }
    }

    async login(req: Request, res: Response): Promise<void> {
        try {
            const { email, password } = req.body;
            const token = await authService.login(email, password);
            if (!token) {
                res.status(401).json({ message: 'Invalid credentials.' });
                return;
            }
            res.status(200).json({ token });
        } catch (error: any) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }
}
