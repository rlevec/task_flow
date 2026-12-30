import { Request } from "express";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import { updatePassword } from "../repositories/auth.repository.js";
import { verifyToken } from "./verifyToken.service.js";
import { hashPassword } from "./hashPassword.service.js";

type DbClient = Pool | PoolClient;

type Params = {
  req: Request;
  client: DbClient;
};

export const resetPassword = async ({ req, client }: Params) => {
  if (!client) return throwNewError(500, "Database client is required.");
  if (!req?.body) return throwNewError(400, "Request body is missing.");

  const { token, password, resetCode } = req.body;

  if (!token) return throwNewError(400, "Missing required token parameter.");
  if (!resetCode) return throwNewError(400, "Missing reset code.");
  if (!password) return throwNewError(400, "Password is required.");

  try {
    const verifiedUser = await verifyToken({
      req,
      client,
      type: "password"
    });

    if (!verifiedUser?.id) {
      return throwNewError(400, "Password reset token verification error!");
    }

    const hashedPassword = await hashPassword({ password });
    if (!hashedPassword) {
      return throwNewError(500, "Failed to hash password.");
    }

    const updatedCount =
      (await updatePassword(client, verifiedUser.id, hashedPassword)) ?? 0;

    if (updatedCount === 0) {
      return throwNewError(404, "User not found or password not updated.");
    }

    return {
      error: false,
      message: "You have successfully reset your password!",
      status: 200,
    };
  } catch (error) {
    const err = error as Error;
    return throwNewError(500, err.message || "Internal Server Error");
  }
};