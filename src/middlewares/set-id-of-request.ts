import { randomUUID } from "crypto";
import type { Request, Response, NextFunction } from "express";

export function setIdOfRequest(
  request: Request,
  response: Response,
  next: NextFunction
) {
  request.user_id = randomUUID();

  return next();
}
