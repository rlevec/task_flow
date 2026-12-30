import crypto from "crypto";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import {
  findUserByEmail,
  updateUserActivationToken,
  updateUserPasswordToken,
} from "../repositories/auth.repository.js";

type DbClient = Pool | PoolClient;
type TokenType = "account" | "password";

type Params = {
  type: TokenType;
  email: string;
  client: DbClient;
};

export const setToken = async ({
  type,
  email,
  client,
}: Params): Promise<string> => {
  if (!client) throwNewError(500, "Database client is required.");
  if (!email) throwNewError(400, "Email is required.");
  if (!["account", "password"].includes(type)) {
    throwNewError(400, "Invalid type.");
  }

  const user = await findUserByEmail(client, email);
  if (!user) throwNewError(404, "User not found.");

  const token = crypto.randomBytes(20).toString("hex");
  const expires = new Date(Date.now() + 3600000);

  let updatedCount = 0;

  if (type === "account") {
    updatedCount =
      (await updateUserActivationToken(client, user.id, token, expires)) ?? 0;
  } else {
    updatedCount =
      (await updateUserPasswordToken(client, user.id, token, expires)) ?? 0;
  }

  if (updatedCount !== 1) {
    const errorMsg: Record<TokenType, string> = {
      account: "Error setting activation token.",
      password: "Error setting reset password token.",
    };
    throwNewError(500, errorMsg[type]);
  }

  return token;
};
