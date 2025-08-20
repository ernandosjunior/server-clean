import jwt, { type Secret, type SignOptions } from "jsonwebtoken";
import type { TokenService } from "../../data/usecases/LoginUserImpl";

const secret: Secret = (process.env.JWT_SECRET ?? "dev-secret") as Secret;
const expiresIn: SignOptions["expiresIn"] =
  (process.env.JWT_EXPIRES_IN ?? "1h") as SignOptions["expiresIn"];

export class JwtTokenService implements TokenService {
  async sign(payload: object): Promise<string> {
    return jwt.sign(payload, secret, { expiresIn } as SignOptions);
  }
}
