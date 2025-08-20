import type { Controller, HttpRequest, HttpResponse } from "../protocols/Http";
import { z } from "zod";
import type { RegisterUser } from "../../domain/usecases/RegisterUser";

const schema = z.object({
  name: z.string().min(1),
  email: z.email(),
  password: z.string().min(6),
});

export class RegisterController implements Controller {
  constructor(private readonly usecase: RegisterUser) {}

  async handle(req: HttpRequest): Promise<HttpResponse> {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return { statusCode: 400, body: { error: z.treeifyError(parsed.error) } };

    try {
      const out = await this.usecase.execute(parsed.data);
      return { statusCode: 200, body: out };
    } catch (e: any) {
      // e.g., email duplicado
      return { statusCode: 400, body: { error: e?.message ?? "Bad Request" } };
    }
  }
}