import type { UserRepository } from '../../domain/repositories/UserRepository';
import type { User } from '../../domain/entities/User';
import { prisma } from '../prisma/prisma';

export class PrismaUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    const r = await prisma.user.findUnique({ where: { id } });
    if (!r) return null;
    return {
      id: r.id,
      name: r.name,
      email: r.email,
      passwordHash: r.passwordHash,
      createdAt: r.createdAt,
    };
  }
  async findByEmail(email: string): Promise<User | null> {
    const r = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (!r) return null;
    return {
      id: r.id,
      name: r.name,
      email: r.email,
      passwordHash: r.passwordHash,
      createdAt: r.createdAt,
    };
  }

  async save(user: User): Promise<User> {
    try {
      const userDoc = await prisma.user.create({
        data: {
          id: user.id,
          name: user.name,
          email: user.email.toLowerCase(),
          passwordHash: user.passwordHash,
          createdAt: user.createdAt,
        },
      });
      return userDoc;
    } catch (e: any) {
      // P2002 = unique constraint (email)
      if (e?.code === 'P2002') throw new Error('E-mail já cadastrado');
      throw e;
    }
  }
}
