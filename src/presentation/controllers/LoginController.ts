import type { Controller, HttpRequest, HttpResponse } from "../protocols/Http";
import { z } from "zod";
import type { LoginUser } from "../../domain/usecases/LoginUser";

const schema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export class LoginController implements Controller {
  constructor(private readonly usecase: LoginUser) {}

  async handle(req: HttpRequest): Promise<HttpResponse> {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return { statusCode: 400, body: { error: z.treeifyError(parsed.error) } };

    try {
      const out = await this.usecase.execute(parsed.data);
      return { statusCode: 200, body: out };
    } catch (e: any) {
      return { statusCode: 401, body: { error: e?.message ?? "Unauthorized" } };
    }
  }
}