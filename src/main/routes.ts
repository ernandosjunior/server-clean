import express from "express";
import type { Controller } from "../presentation/protocols/Http";

export function adaptRoute(controller: Controller) {
  return async (req: express.Request, res: express.Response) => {
    const httpRequest = {
      body: req.body,
      query: req.query,
      params: req.params,
    };
    const httpRes = await controller.handle(httpRequest);
    if (httpRes.body !== undefined) return res.status(httpRes.statusCode).json(httpRes.body);
    return res.sendStatus(httpRes.statusCode);
  };
}