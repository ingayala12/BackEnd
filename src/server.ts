import express from "express";
import { router } from "./router";
import { db } from "./config/db";
import colors from "colors";
import cors, { CorsOptions } from "cors";
import morgan from "morgan";

//Conectar a base de datos
export const connectDB = async () => {
  try {
    await db.authenticate();
    db.sync();
  } catch (error) {
    console.log(colors.red.bold("Hubo un error al connectar a la DB"));
  }
};
connectDB();

//Intancia de Express
export const server = express();

server.use(morgan("dev"));

//Permitir conexiones
const corsOption: CorsOptions = {
  origin: (origin, callback) => {
    if (origin === process.env.FRONTEND_URL) {
      callback(null, true);
    } else {
      callback(new Error("Error de CORS"));
    }
  },
};

server.use(cors(corsOption));

//Leer datos de formulario
server.use(express.json());

//Routing
server.use("/api/products", router);
