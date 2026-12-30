import { Request } from "express";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import { findUserByEmail } from "../repositories/auth.repository.js";
import { verifyPassword } from "./verifyPassword.service.js";

type DbClient = Pool | PoolClient;

type Params = {
  req: Request;
  client: DbClient;
};

export const login = async ({ req, client }: Params) => {
  if (!client) return throwNewError(500, "Database client is required.");
  if (!req?.body) return throwNewError(400, "Request body is missing.");

  const { email, password } = req.body || {};

  if (!email) return throwNewError(400, "Email is required.");
  if (!password) return throwNewError(400, "Password is required.");

  try {
    const user = await findUserByEmail(client, email);

    if (!user) return throwNewError(401, "Invalid credentials.");

    if (!user.is_activated) {
      return throwNewError(
        401,
        "Please check your email for account activation.",
      );
    }

    const isPasswordValid = await verifyPassword({
      password,
      hashedPassword: user.password,
    });

    if (!isPasswordValid) return throwNewError(401, "Invalid credentials.");

    req.session.user = {
      id: user.id,
      email: user.email,
    };

    return {
      error: false,
      status: 200,
      isLogin: true,
      message: "Logged in successfully",
      user: { id: user.id, email: user.email },
    };
  } catch (err) {
    const error = err as Error;
    return throwNewError(500, error.message || "Internal Server Error");
  }
};
