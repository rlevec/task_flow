import { Request } from "express";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import {
  findUserByEmail,
  updateUserActivationCodeByEmail,
} from "../repositories/auth.repository.js";
import { setToken } from "./setToken.service.js";
import { sendMail } from "./sendMail.service.js";

type DbClient = Pool | PoolClient;

type Params = {
  req: Request;
  client: DbClient;
};

export const resendActivation = async ({ req, client }: Params) => {
  if (!client) return throwNewError(500, "Database client is required.");
  if (!req?.body) return throwNewError(400, "Request body is missing.");

  const { email } = req.body || {};

  if (!email) return throwNewError(400, "Email is required.");

  try {
    const user = await findUserByEmail(client, email);

    if (!user) return throwNewError(404, "User does not exist.");
    if (user.is_activated)
      return throwNewError(409, "User is already activated.");

    const activationCode = Math.floor(
      100000 + Math.random() * 900000,
    ).toString();

    const activationToken = await setToken({
      client,
      email,
      type: "account",
    });

    const updateCount =
      (await updateUserActivationCodeByEmail(client, email, activationCode)) ??
      0;

    if (updateCount !== 1) {
      return throwNewError(500, "Failed to update activation code.");
    }

    const nodemailerResponse = await sendMail({
      email,
      token: activationToken,
      type: "account",
      activationCode,
    });

    if (!nodemailerResponse) {
      return throwNewError(500, "Failed to send activation email.");
    }

    return {
      success: true,
      message:
        "An activation email with code has been sent to your email address.",
      status: 200,
    };
  } catch (error) {
    const err = error as Error;
    return throwNewError(500, err.message || "Internal Server Error");
  }
};
