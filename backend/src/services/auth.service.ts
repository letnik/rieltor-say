import bcrypt from 'bcrypt';
import { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma.js';

// Types
export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'CLIENT' | 'REALTOR' | 'AGENCY' | 'ADMIN';
  phone?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  phone?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResult {
  user: User;
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}

export interface TokenResult {
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  private fastify: FastifyInstance;

  constructor(fastify?: FastifyInstance) {
    this.fastify = fastify as FastifyInstance;
  }

  setFastify(fastify: FastifyInstance) {
    this.fastify = fastify;
  }

  async register(data: RegisterData): Promise<AuthResult> {
    // Check if user already exists
    const existingUser = await this.findUserByEmail(data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 12);

    // Create user in database
    const dbUser = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash: hashedPassword,
        name: `${data.firstName} ${data.lastName}`,
        role: data.role,
        phone: data.phone || null,
      },
    });

    const user: User = {
      id: dbUser.id.toString(),
      email: dbUser.email || '',
      firstName: data.firstName,
      lastName: data.lastName,
      role: dbUser.role,
      phone: dbUser.phone,
      createdAt: dbUser.createdAt,
      updatedAt: dbUser.updatedAt,
    };

    // Generate tokens
    const tokens = await this.generateTokens(user);

    return {
      user,
      tokens,
    };
  }

  async login(data: LoginData): Promise<AuthResult> {
    const dbUser = await this.findUserByEmail(data.email);
    if (!dbUser) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(data.password, dbUser.passwordHash);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    // Update last login
    await prisma.user.update({
      where: { id: dbUser.id },
      data: { lastLoginAt: new Date() },
    });

    const user: User = {
      id: dbUser.id.toString(),
      email: dbUser.email || '',
      firstName: dbUser.name.split(' ')[0] || '',
      lastName: dbUser.name.split(' ').slice(1).join(' ') || '',
      role: dbUser.role,
      phone: dbUser.phone,
      createdAt: dbUser.createdAt,
      updatedAt: dbUser.updatedAt,
    };

    // Generate tokens
    const tokens = await this.generateTokens(user);

    return {
      user,
      tokens,
    };
  }

  async logout(userId: string): Promise<void> {
    // TODO: Implement token blacklisting or database logout tracking
    // For now, just return success
    return Promise.resolve();
  }

  async refreshToken(refreshToken: string): Promise<TokenResult> {
    try {
      // Verify refresh token
      const decoded = this.fastify.jwt.verify(refreshToken) as any;
      
      // Get user from database
      const dbUser = await this.findUserById(decoded.id);
      if (!dbUser) {
        throw new Error('Invalid token');
      }

      const user: User = {
        id: dbUser.id.toString(),
        email: dbUser.email || '',
        firstName: dbUser.name.split(' ')[0] || '',
        lastName: dbUser.name.split(' ').slice(1).join(' ') || '',
        role: dbUser.role,
        phone: dbUser.phone,
        createdAt: dbUser.createdAt,
        updatedAt: dbUser.updatedAt,
      };

      // Generate new tokens
      const tokens = await this.generateTokens(user);

      return tokens;
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  private async generateTokens(user: User): Promise<TokenResult> {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = this.fastify.jwt.sign(payload, {
      expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    });

    const refreshToken = this.fastify.jwt.sign(payload, {
      expiresIn: '7d',
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  private async findUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  private async findUserById(id: string) {
    return prisma.user.findUnique({
      where: { id: parseInt(id) },
    });
  }
} 