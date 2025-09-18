import { randomUUID } from "crypto";
import { z } from "zod";
import type { Request, Response } from "express";

import { AppError } from "../utils/app-error.js";

export class ProductController {
  index(request: Request, response: Response) {
    const users = [
      {
        id: randomUUID(),
        username: "@eloicrvg",
        created_at: new Date(),
      },
      {
        id: randomUUID(),
        username: "@joaozinhogamer",
        created_at: new Date(),
      },
      {
        id: randomUUID(),
        username: "@heloisammn",
        created_at: new Date(),
      },
    ];

    response.status(200).json(users);
  }

  show(request: Request, response: Response) {
    const { id } = request.params;

    response.status(200).json({
      id,
      username: "@eloicrvg",
      create_at: new Date(),
    });
  }

  create(request: Request, response: Response) {
    const bodySchema = z.object({
      username: z.string("um usuário é requerido."),
      age: z.number(),
    });

    const { username, age } = bodySchema.parse(request.body);

    response.status(201).send({
      id: randomUUID(),
      username: `@${username}`,
      age,
      created_at: new Date(),
    });
  }

  delete(request: Request, response: Response) {
    throw new AppError(
      "It was not possible delete a user. try again later",
      500
    );
  }
}
