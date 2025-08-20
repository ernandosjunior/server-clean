import bcrypt from "bcrypt";
import type { HasherComparer } from "../../data/usecases/LoginUserImpl";
import { Hasher } from "../../data/usecases/RegisterUserImpl";

const rounds = Number(process.env.BCRYPT_SALT_ROUNDS ?? 10);

export class BcryptHasher implements Hasher, HasherComparer {
  async hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, rounds);
  }
  async compare(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }
}