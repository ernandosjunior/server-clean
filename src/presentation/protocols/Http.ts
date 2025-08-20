export type HttpRequest<TBody = any> = { body?: TBody };
export type HttpResponse<T = any> = { statusCode: number; body?: T };
export interface Controller<TReq = any> {
  handle(req: HttpRequest<TReq>): Promise<HttpResponse>;
}