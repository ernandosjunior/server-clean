import type { LoginInput, LoginOutput } from "../models/Auth";

export interface LoginUser {
  execute(input: LoginInput): Promise<LoginOutput>;
}