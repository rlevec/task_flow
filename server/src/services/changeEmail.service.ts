import { Request } from "express";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import {
  findUserById,
  findUserByEmail,
  updateEmail,
} from "../repositories/auth.repository.js";
import { verifyPassword } from "./verifyPassword.service.js";

type DbClient = Pool | PoolClient;

type Params = {
  req: Request;
  client: DbClient;
};

export const changeEmail = async ({ req, client }: Params) => {
  if (!client) throwNewError(500, "Database client is required.");

  const userId = req.session?.user?.id;
  if (!userId) {
    return throwNewError(401, "Unauthorized: User session not found");
  }

  const { newEmail, password } = req.body || {};
  if (!newEmail || !password) {
    return throwNewError(400, "New email and current password are required");
  }

  const user = await findUserById(client, userId);
  if (!user) {
    return throwNewError(404, "User not found");
  }

  const isPasswordValid = await verifyPassword({
    password,
    hashedPassword: user.password,
  });
  if (!isPasswordValid) {
    return throwNewError(401, "Incorrect current password");
  }

  if (user.email === newEmail) {
    return throwNewError(400, "New email cannot be the same as current email");
  }

  const existingEmailUser = await findUserByEmail(client, newEmail);
  if (existingEmailUser) {
    return throwNewError(409, "Email is already registered by another account");
  }

  const updatedRows = await updateEmail(client, userId, newEmail);
  if (updatedRows !== 1) {
    return throwNewError(500, "Failed to update email address");
  }

  if (req.session.user) {
    req.session.user.email = newEmail;
  }

  return {
    error: false,
    message: "Email updated successfully.",
    status: 200,
  };
};
