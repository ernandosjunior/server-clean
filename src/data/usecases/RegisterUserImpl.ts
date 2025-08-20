import type { RegisterUser } from "../../domain/usecases/RegisterUser";
import type { LoginOutput, RegisterInput } from "../../domain/models/Auth";
import type { UserRepository } from "../../domain/repositories/UserRepository";
import { TokenService } from "./LoginUserImpl";

export interface Hasher {
  hash(plain: string): Promise<string>;
}

export class RegisterUserImpl implements RegisterUser {
  constructor(
    private readonly repo: UserRepository,
    private readonly hasher: Hasher,
    private readonly idFactory: () => string,
    private readonly now: () => Date,
    private readonly token: TokenService,
  ) {}

  async execute({ name, email, password }: RegisterInput): Promise<LoginOutput> {
    const exists = await this.repo.findByEmail(email);
    if (exists) throw new Error("E-mail já cadastrado");

    const passwordHash = await this.hasher.hash(password);
    const user = await this.repo.save({
      id: this.idFactory(),
      name,
      email,
      passwordHash,
      createdAt: this.now(),
    });
    const accessToken = await this.token.sign({ sub: user.id, email: user.email });
    return { accessToken: accessToken, name: name}
  }
}