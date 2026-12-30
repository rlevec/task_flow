import { Request } from "express";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import {
  findUserByEmail,
  updateUserPasswordResetCode,
} from "../repositories/auth.repository.js";
import { setToken } from "./setToken.service.js";
import { sendMail } from "./sendMail.service.js";

type DbClient = Pool | PoolClient;

type Params = {
  req: Request;
  client: DbClient;
};

export const forgotPassword = async ({ req, client }: Params) => {
  if (!client) return throwNewError(500, "Database client is required.");
  if (!req?.body) return throwNewError(400, "Request body is missing.");

  const { email } = req.body || {};

  if (!email) return throwNewError(400, "Email is required.");

  try {
    const user = await findUserByEmail(client, email);
    if (!user) {
      return throwNewError(400, "Invalid credentials");
    }

    const token = await setToken({ type: "password", email, client });
    if (!token) {
      return throwNewError(500, "Failed to generate token");
    }

    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();

    const nodemailerResponse = await sendMail({
      email,
      token,
      type: "password",
      activationCode: resetCode,
    });

    if (!nodemailerResponse) {
      return throwNewError(500, "Failed to send reset email");
    }

    const resetPasswordCodeUpdated =
      (await updateUserPasswordResetCode(client, user.id, resetCode)) ?? 0;

    if (resetPasswordCodeUpdated === 0) {
      return throwNewError(
        500,
        "Error occurred during reset code update process"
      );
    }

    return {
      error: false,
      message:
        "A reset email with code has been sent to your email address.",
      status: 200,
    };
  } catch (err) {
    const error = err as Error;
    return throwNewError(500, error.message || "Internal Server Error");
  }
};