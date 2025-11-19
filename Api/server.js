import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import serverless from "serverless-http";

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Conexión MongoDB
mongoose.connect("mongodb+srv://Jaeger666_:paul1234@cluster0.qo6laex.mongodb.net/miapp");

mongoose.connection.once("open", () => {
  console.log("Conexión Exitosa con MongoDB");
});

mongoose.connection.on("error", (error) => {
  console.error("Error de conexión:", error);
});

// Schema Usuarios
const UsuariosSchema = new mongoose.Schema({
  Usuario: String,
  Correo: String,
  Telefono: Number,
  Contra: String,
  Rol: String
});

const Usuarios = mongoose.model("Usuarios", UsuariosSchema);

// ENDPOINT CREAR
app.post("/crear", async (req, res) => {
  try {
    const nuevoUsuario = new Usuarios({
      Usuario: req.body.Usuario,
      Correo: req.body.Correo,
      Telefono: req.body.Telefono,
      Contra: req.body.Contra,
      Rol: req.body.Rol
    });

    await nuevoUsuario.save();
    res.status(201).send("Usuario Registrado");
  } catch (error) {
    res.status(500).send("Error: " + error.message);
  }
});

// ENDPOINT LOGIN
app.post("/login", async (req, res) => {
  try {
    const { Correo, Contra } = req.body;

    if (!Correo || !Contra) {
      return res.status(400).send("Correo y Contraseña son requeridos.");
    }

    const usuario = await Usuarios.findOne({ Correo });

    if (!usuario) {
      return res.status(401).send("Correo no encontrado.");
    }

    res.json({
      message: "Inicio de sesión exitoso",
      user: usuario
    });

  } catch (error) {
    res.status(500).send("Error interno en login.");
  }
});

// Exportar como función serverless
export const handler = serverless(app);
