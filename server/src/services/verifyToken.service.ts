import { Request } from "express";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import {
  selectUserByToken,
  updateUserAfterVerification,
} from "../repositories/auth.repository.js";

type DbClient = Pool | PoolClient;
type VerificationType = "account" | "password";

type Params = {
  req: Request;
  client: DbClient;
  type: VerificationType;
};

export const verifyToken = async ({ req, client, type }: Params) => {
  if (!client) return throwNewError(500, "Database client is required.");
  if (!req?.body) return throwNewError(400, "Request body is missing.");

  const {
    token,
    activationCode,
    resetCode,
  }: {
    token: string;
    activationCode?: string;
    resetCode?: string;
  } = req.body;

  if (!token) throwNewError(400, "Token is required.");
  if (!["account", "password"].includes(type)) {
    return throwNewError(400, "Invalid type.");
  }

  const user = await selectUserByToken(client, token, type);
  if (!user) {
    throwNewError(
      400,
      `${type === "account" ? "Account activation" : "Password reset"} token is invalid or has expired!`
    );
  }

  if (type === "account" && user.is_activated) {
    return throwNewError(400, "You have already activated your account!");
  }

  const providedCode = type === "account" ? activationCode : resetCode;
  const codeField = type === "account" ? "activation_code" : "reset_code";

  if (providedCode && providedCode.trim() !== user[codeField]) {
    return throwNewError(
      400,
      `Invalid ${type === "account" ? "activation" : "reset"} code.`
    );
  }

  const updatedCount =
    (await updateUserAfterVerification(client, user.id, type)) ?? 0;

  if (updatedCount !== 1) {
    return throwNewError(
      500,
      `An error occurred during ${type === "account" ? "account activation" : "password reset"}!`
    );
  }

  return user;
};