import { Request } from "express";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import {
  findUserByEmail,
  createUser,
  updateUserActivationCode,
} from "../repositories/auth.repository.js";
import { hashPassword } from "./hashPassword.service.js";
import { setToken } from "./setToken.service.js";
import { sendMail } from "./sendMail.service.js";

type DbClient = Pool | PoolClient;

type Params = {
  req: Request;
  client: DbClient;
};

export const register = async ({ req, client }: Params) => {
  if (!client) return throwNewError(500, "Database client is required.");
  if (!req?.body) return throwNewError(400, "Request body is missing.");

  const { email, password, terms } = req.body || {};

  if (!email || !password) {
    return throwNewError(400, "Email and password are required");
  }

  if (terms !== true) {
    return throwNewError(400, "You must accept the terms and conditions.");
  }

  const existingEmailUser = await findUserByEmail(client, email);
  if (existingEmailUser) {
    if (!existingEmailUser.is_activated) {
      return throwNewError(
        400,
        "Check your email for account activation email.",
      );
    }
    return throwNewError(409, "Email is already registered");
  }

  const hashedPassword = await hashPassword({ password });
  if (!hashedPassword) {
    return throwNewError(500, "Failed to hash password");
  }

  const newUser = await createUser(client, {
    email,
    password: hashedPassword,
    terms,
  });

  if (!newUser?.id) {
    return throwNewError(500, "Error occurred during registration process");
  }

  const token = await setToken({ type: "account", email, client });
  if (!token) return throwNewError(500, "Failed to generate token");

  const activationCode = Math.floor(100000 + Math.random() * 900000).toString();

  const updatedUserActivationCode =
    (await updateUserActivationCode(client, newUser.id, activationCode)) ?? 0;

  if (updatedUserActivationCode !== 1) {
    return throwNewError(
      500,
      "Error occurred during activation code update process",
    );
  }

  const nodemailerResponse = await sendMail({
    email,
    token,
    type: "account",
    activationCode,
  });

  if (!nodemailerResponse) {
    return throwNewError(500, "Failed to send activation email");
  }

  return {
    error: false,
    message:
      "You have successfully registered. An activation email with code has been sent to your email address.",
    status: 200,
  };
};
