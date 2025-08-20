export type LoginInput = { email: string; password: string };
export type RegisterInput = { name: string; email: string; password: string };
export type LoginOutput = { accessToken: string; name: string };