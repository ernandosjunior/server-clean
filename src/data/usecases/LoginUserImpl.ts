import type { LoginUser } from "../../domain/usecases/LoginUser";
import type { LoginInput, LoginOutput } from "../../domain/models/Auth";
import type { UserRepository } from "../../domain/repositories/UserRepository";

export interface HasherComparer {
  compare(plain: string, hash: string): Promise<boolean>;
}
export interface TokenService {
  sign(payload: object): Promise<string>;
}

export class LoginUserImpl implements LoginUser {
  constructor(
    private readonly repo: UserRepository,
    private readonly hasher: HasherComparer,
    private readonly token: TokenService,
  ) {}

  async execute({ email, password }: LoginInput): Promise<LoginOutput> {
    const user = await this.repo.findByEmail(email);
    if (!user) throw new Error("Credenciais inválidas");

    const ok = await this.hasher.compare(password, user.passwordHash);
    if (!ok) throw new Error("Credenciais inválidas");

    const accessToken = await this.token.sign({ sub: user.id, email: user.email });
    return { accessToken, name: user.name };
  }
}