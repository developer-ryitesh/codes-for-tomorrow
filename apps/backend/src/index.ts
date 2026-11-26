import dotenv from "dotenv";
dotenv.config({ path: "../../.env" });
import fs from "fs";
import express, { NextFunction, Request, Response } from "express";
import cookieParser from "cookie-parser";
import routes from "./routes/routes";
import createHttpError from "http-errors";
import fileUpload from "express-fileupload";
import path from "path";
import { app, server } from "./socket/socket";
import { corsOptions } from "./config/cors.config";
import cors from "cors";
import { syncDatabase } from "./database";

const PORT = process.env.PORT || 8000;

interface CustomError extends Error {
   status?: number;
}
// middlewares
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({ useTempFiles: false }));
app.use("/api/v1", routes);

const client = path.join(__dirname, "..", "..", "web", "dist");
if (fs.existsSync(client + "/index.html")) {
   app.use(express.static(client));
   app.use("*", (req, res) => {
      res.sendFile(client + "/index.html");
   });
}
app.use(async (req, res, next) => {
   next(createHttpError.NotFound());
});
app.use((err: CustomError, req: Request, res: Response, next: NextFunction) => {
   res.status(err.status || 500);
   res.send({ error: { status: err.status || 500, message: err.message } });
});

// server
const bootstrap = async () => {
   try {
      // First create database tables
      await syncDatabase();

      // Then start application
      server.listen(PORT, () => {
         console.log(`Server running on port ${PORT}`);
      });
   } catch (error) {
      console.error("Application startup failed:", error);
      process.exit(1);
   }
};

bootstrap();
