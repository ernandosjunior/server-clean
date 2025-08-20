import type { LoginOutput, RegisterInput } from "../models/Auth";

export interface RegisterUser {
  execute(input: RegisterInput): Promise<LoginOutput>;
}