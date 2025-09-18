import express from "express";
import { checkTypeOfParameters } from "./middlewares/check-type-of-parameters.js";
import { setIdOfRequest } from "./middlewares/set-id-of-request.js";

const app = express();

app.use(express.json());

// app.use(checkTypeOfParameters);
// app.use();

const PORT = 3333;

app.get("/route", (request, response) => {
  response.send("Hello World with Express!");
});

app.get("/route/:id", checkTypeOfParameters, (request, response) => {
  const { id } = request.params;

  response.send(`you are trying do acess the data with id: ${id}`);
});

app.get("/products", (request, response) => {
  const { page, limit } = request.query;

  response.send(`Page ${page} with ${limit} items`);
});

app.post("/products", (request, response) => {
  const { name, price } = request.body;

  response.status(200).json({
    message: "Product was created!",
    body: {
      name,
      price,
    },
  });
});

app.get("/user", setIdOfRequest, (request, response) => {
  const user_id = request.user_id;

  response
    .status(200)
    .json({ username: "Gustavo", password: 123456, id: user_id });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
