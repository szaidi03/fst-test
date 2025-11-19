import { AppDataSource } from '../data-source';
import { User } from '../entities/User';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

const userRepository = AppDataSource.getRepository(User);

export class AuthService {
    private readonly jwtSecret: string;

    constructor() {
        if (!process.env.JWT_SECRET) {
            throw new Error('FATAL ERROR: JWT_SECRET is not defined.');
        }
        this.jwtSecret = process.env.JWT_SECRET;
    }

    async register(email: string, password: string): Promise<User> {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = userRepository.create({ email, password: hashedPassword });
        await userRepository.save(user);
        return user;
    }

    async login(email: string, password: string): Promise<string | null> {
        const user = await userRepository.findOneBy({ email });
        if (!user) return null;

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) return null;

        const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, this.jwtSecret, { expiresIn: '1h' });
        return token;
    }
}
