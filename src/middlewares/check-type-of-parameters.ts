import type { Request, Response, NextFunction } from "express";

export function checkTypeOfParameters(
  request: Request,
  response: Response,
  next: NextFunction
) {
  const { id } = request.params;

  console.log(id);

  if (!Number.isNaN(Number(id))) {
    const numericId = Number(id);

    console.log(`The id is a valid number: ${numericId}`);
  } else {
    console.log("The ID that was received in route is a String");
  }

  return next();
}
