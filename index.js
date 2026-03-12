 const express = require("express");
const app = express();
const controller = require("./controller/controller")

app.use("/api", controller)

const PORT = 3012;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});