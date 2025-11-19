import { AuthService } from '../../services/AuthService';
import { AppDataSource } from '../../data-source';
import { User } from '../../entities/User';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

// Mock the dependencies
jest.mock('../../data-source', () => ({
  AppDataSource: {
    getRepository: jest.fn().mockReturnValue({
      create: jest.fn(),
      save: jest.fn(),
      findOneBy: jest.fn(),
    }),
  },
}));

jest.mock('bcryptjs');
jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
  verify: jest.fn(),
}));

describe('AuthService', () => {
  let authService: AuthService;
  let userRepository: any;

  beforeEach(() => {
    // Set JWT_SECRET before initializing AuthService
    process.env.JWT_SECRET = 'test-secret';
    authService = new AuthService();
    userRepository = AppDataSource.getRepository(User);
  });

  afterEach(() => {
    jest.clearAllMocks();
    delete process.env.JWT_SECRET;
  });

  describe('register', () => {
    it('should hash the password and save the new user', async () => {
      const email = 'test@example.com';
      const password = 'password123';
      const hashedPassword = 'hashedpassword';
      const user = new User();
      user.email = email;
      user.password = hashedPassword;

      (bcrypt.hash as jest.Mock).mockResolvedValue(hashedPassword);
      userRepository.create.mockReturnValue(user);
      userRepository.save.mockResolvedValue(user);

      const result = await authService.register(email, password);

      expect(bcrypt.hash).toHaveBeenCalledWith(password, 10);
      expect(userRepository.create).toHaveBeenCalledWith({ email, password: hashedPassword });
      expect(userRepository.save).toHaveBeenCalledWith(user);
      expect(result).toEqual(user);
    });
  });

  describe('login', () => {
    it('should return a JWT token for valid credentials', async () => {
      const email = 'test@example.com';
      const password = 'password123';
      const hashedPassword = 'hashedpassword';
      const user = new User();
      user.id = 1;
      user.email = email;
      user.password = hashedPassword;
      user.role = 'user';
      const token = 'jwt-token';

      userRepository.findOneBy.mockResolvedValue(user);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      (jwt.sign as jest.Mock).mockReturnValue(token);

      const result = await authService.login(email, password);

      expect(userRepository.findOneBy).toHaveBeenCalledWith({ email });
      expect(bcrypt.compare).toHaveBeenCalledWith(password, hashedPassword);
      expect(jwt.sign as jest.Mock).toHaveBeenCalledWith(
        { userId: user.id, email: user.email, role: user.role },
        'test-secret',
        { expiresIn: '1h' }
      );
      expect(result).toEqual(token);
    });

    it('should return null if user is not found', async () => {
      const email = 'test@example.com';
      const password = 'password123';

      userRepository.findOneBy.mockResolvedValue(null);

      const result = await authService.login(email, password);

      expect(result).toBeNull();
      expect(bcrypt.compare).not.toHaveBeenCalled();
      expect(jwt.sign).not.toHaveBeenCalled();
    });

    it('should return null for invalid password', async () => {
        const email = 'test@example.com';
        const password = 'wrongpassword';
        const user = new User();
        user.email = email;
        user.password = 'hashedpassword';

        userRepository.findOneBy.mockResolvedValue(user);
        (bcrypt.compare as jest.Mock).mockResolvedValue(false);

        const result = await authService.login(email, password);

        expect(result).toBeNull();
        expect(jwt.sign).not.toHaveBeenCalled();
      });
    });
});
