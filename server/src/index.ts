import express from "express";

import cors from "cors";

import cookieParser from "cookie-parser";

import session from "express-session";
import connectPgSimple from "connect-pg-simple";

import { initPostgresDb } from "./postgres/init.postgres";

import pool from "./postgres/pool.postgres";

import { errorMiddleware } from "./middlewares/error.middleware";

import formdataRoutes from "./routes/formdata.routes";
import authRoutes from "./routes/auth.routes";
import { env } from "./config/env";

async function startServer() {
  try {
    await initPostgresDb();

    const app = express();

    app.use(
      cors({
        origin: env.clientOrigin,
        credentials: true,
      }),
    );

    app.use(cookieParser());

    app.use(express.json());

    const PgSession = connectPgSimple(session);

    app.use(
      session({
        store: new PgSession({
          pool,
          tableName: "session",
        }),
        secret: env.sessionSecret,
        resave: false,
        saveUninitialized: false,
        cookie: {
          httpOnly: true,
          secure: env.isProduction,
          sameSite: "lax",
          maxAge: 1000 * 60 * 60 * 24 * 7,
        },
      }),
    );

    app.get("/", (req, res, next) => {
      console.log("GLOBAL HIT:", req.method, req.url);
      next();
    });

    app.use("/api/formdata", formdataRoutes);
    app.use("/api/auth", authRoutes);

    app.use(errorMiddleware);

    app.listen(env.port, () => {
      console.log(`Server running on http://localhost:${env.port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
