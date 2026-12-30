import { NextFunction, Request, Response } from "express";

import { register } from "../services/register.service.js";
import { login } from "../services/login.service.js";
import { resetPassword } from "../services/resetPassword.service.js";
import { forgotPassword } from "../services/forgotPassword.service.js";
import { resendActivation } from "../services/resendActivation.service.js";
import { accountActivation } from "../services/accountActivation.service.js";
import { logout } from "../services/logout.service.js";
import { changeEmail } from "../services/changeEmail.service.js";
import { changePassword } from "../services/changePassword.js";

import pool from "../postgres/pool.postgres.js";

const AUTH_SERVICES = {
  register,
  login,
  resetPassword,
  forgotPassword,
  resendActivation,
  accountActivation,
  changeEmail,
  changePassword,
} as const;

type AuthType = keyof typeof AUTH_SERVICES;

export const authController = async (
  req: Request,
  res: Response,
  next: NextFunction,
  type: string,
) => {
  if (type === "logout") {
    try {
      const response = await logout({ req, res });
      return res.status(200).json(response);
    } catch (error) {
      return next(error);
    }
  }

  const service = AUTH_SERVICES[type as AuthType];

  if (!service) {
    return res.status(400).json({ error: "Invalid dynamic auth type" });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const response = await service({ req, client });

    await client.query("COMMIT");

    return res.status(response?.status || 200).json(response);
  } catch (error) {
    console.error(`Error handling ${type} request:`, error);

    await client.query("ROLLBACK");

    next(error);
  } finally {
    client.release();
  }
};
