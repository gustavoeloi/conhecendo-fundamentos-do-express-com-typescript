import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";

import { routes } from "./routes/index.js";

import { checkTypeOfParameters } from "./middlewares/check-type-of-parameters.js";
import { setIdOfRequest } from "./middlewares/set-id-of-request.js";

import { ZodError } from "zod";
import { AppError } from "./utils/app-error.js";

const app = express();

app.use(express.json());

app.use(routes);

const PORT = 3333;

app.use((error: any, request: Request, response: Response, _: NextFunction) => {
  if (error instanceof AppError) {
    const { message, statusCode } = error;

    return response.status(statusCode).json({ message });
  }

  if (error instanceof ZodError) {
    response
      .status(400)
      .json({ message: "Validation Error", issues: error.issues });
  }

  return response.status(500).json({ message: error.message });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
