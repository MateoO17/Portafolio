const express = require("express");
const Service = require("./src/service.js");
const app = express();
const port = 3000;
app.use(express.json());

app.get("/", (req, res) =>
  res.json({ message: "Lista de usuarios", body: Service.getUsers() }),
);

app.get("/:id", (req, res) =>
  res.json({
    message: "Usuario encontrado",
    body: Service.FindUser(req.params.id),
  }),
);

app.post("/", (req, res) => {
  let NewUser = Service.createUser(req.body);
  res.json({ message: "Usuario creado", body: NewUser });
});

app.put("/:id", (req, res) => {
  let NewUser = Service.UpdateUser(req.params.id, req.body);
  res.json({ message: "Usuario actualizado", body: NewUser });
});

app.delete("/:id", (req, res) => {
  let NewUser = Service.DeleteUser(req.params.id);
  res.json({ message: "Usuario eliminado", body: NewUser });
});

app.listen(port, () =>
  console.log(`Servidor corriendo en el puerto http://localhost:${port}`),
);
