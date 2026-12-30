import { Request } from "express";
import { Session, SessionData } from "express-session";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import {
  findUserById,
  updatePassword,
} from "../repositories/auth.repository.js";
import { verifyPassword } from "./verifyPassword.service.js";
import { hashPassword } from "./hashPassword.service.js";

type CustomRequest = Request & {
  session: Session & Partial<SessionData>;
};

type DbClient = Pool | PoolClient;

type Params = {
  req: CustomRequest;
  client: DbClient;
};

export const changePassword = async ({ req, client }: Params) => {
  if (!client) return throwNewError(500, "Database client is required.");

  const userId = req.session?.user?.id;
  if (!userId) {
    return throwNewError(401, "Unauthorized: User session not found");
  }

  const { password, newPassword } = req.body || {};
  if (!password || !newPassword) {
    return throwNewError(400, "Current password and new password are required");
  }

  const user = await findUserById(client, userId);
  if (!user) {
    return throwNewError(404, "User not found");
  }

  const isMatch = await verifyPassword({
    password: password,
    hashedPassword: user.password,
  });

  if (!isMatch) {
    return throwNewError(401, "Incorrect current password");
  }

  if (password === newPassword) {
    return throwNewError(400, "New password cannot be the same as the current password");
  }

  const newHashedPassword = await hashPassword({ password: newPassword });

  if (!newHashedPassword) {
    throwNewError(500, "Failed to hash new password");
  }

  const updatedRows = await updatePassword(client, userId, newHashedPassword);
  if (updatedRows !== 1) {
    return throwNewError(500, "Failed to update password");
  }

  return {
    error: false,
    message: "Password changed successfully.",
    status: 200,
  };
};