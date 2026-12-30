import { Request } from "express";
import { Pool, PoolClient } from "pg";
import { throwNewError } from "../utils/throwNewError.js";
import { verifyToken } from "./verifyToken.service.js";

type DbClient = Pool | PoolClient;

type Params = {
  req: Request;
  client: DbClient;
};

export const accountActivation = async ({ req, client }: Params) => {
  if (!client) return throwNewError(500, "Database client is required.");
  if (!req?.body) return throwNewError(400, "Request body is missing.");

  const { token, activationCode } = req.body || {};

  if (!token) return throwNewError(400, "Missing required token parameter.");
  if (!activationCode) return throwNewError(400, "Missing activation code.");

  try {
    const verifiedUser = await verifyToken({
      req,
      client,
      type: "account"
    });

    if (!verifiedUser) {
      return throwNewError(400, "Account activation token verification error!");
    }

    return {
      error: false,
      message: "You have successfully activated your account!",
      status: 200,
    };
  } catch (error) {
    const err = error as Error;
    return throwNewError(500, err.message || "Internal Server Error");
  }
};