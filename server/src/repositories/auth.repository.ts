import { Pool, PoolClient } from "pg";

type DbClient = Pool | PoolClient;
type VerificationType = "account" | "password";

export const findUserByEmail = async (client: DbClient, email: string) => {
  const query = `SELECT * FROM users WHERE email = $1`;
  const result = await client.query(query, [email]);
  return result.rows[0] || null;
};

export const findUserById = async (client: DbClient, id: number) => {
  const query = `SELECT * FROM users WHERE id = $1`;
  const result = await client.query(query, [id]);
  return result.rows[0] || null;
};

export const selectUserByToken = async (
  client: DbClient,
  token: string,
  type: VerificationType,
) => {
  const tokenField =
    type === "account" ? "activation_token" : "reset_password_token";
  const expiresField =
    type === "account" ? "activation_expires_at" : "reset_password_expires";

  const query = `
    SELECT * FROM users
    WHERE ${tokenField} = $1
    AND ${expiresField} > NOW()
  `;

  const result = await client.query(query, [token]);
  return result.rows[0] || null;
};

export const createUser = async (
  client: DbClient,
  data: {
    email: string;
    password: string;
    terms: boolean;
  },
) => {
  const query = `
    INSERT INTO users (email, password, terms)
    VALUES ($1, $2, $3)
    RETURNING id, email, terms, created_at
  `;
  const result = await client.query(query, [
    data.email,
    data.password,
    data.terms,
  ]);
  return result.rows[0];
};

export const updateUserActivationCode = async (
  client: DbClient,
  id: number,
  activationCode: string,
) => {
  const query = `
    UPDATE users
    SET activation_code = $1
    WHERE id = $2
  `;
  const result = await client.query(query, [activationCode, id]);
  return result.rowCount;
};

export const updateUserActivationCodeByEmail = async (
  client: DbClient,
  email: string,
  activationCode: string,
) => {
  const query = `
    UPDATE users
    SET activation_code = $1
    WHERE email = $2
  `;
  const result = await client.query(query, [activationCode, email]);
  return result.rowCount;
};

export const updateUserEmail = async (
  client: DbClient,
  id: number,
  email: string,
) => {
  const query = `
    UPDATE users
    SET email = $1
    WHERE id = $2
  `;
  const result = await client.query(query, [email, id]);
  return result.rowCount;
};

export const updateUserPasswordResetCode = async (
  client: DbClient,
  id: number,
  resetCode: string,
) => {
  const query = `UPDATE users SET reset_code = $1 WHERE id = $2`;
  const result = await client.query(query, [resetCode, id]);
  return result.rowCount;
};

export const updateUserActivationToken = async (
  client: DbClient,
  id: number,
  token: string,
  expires: Date | string,
) => {
  const query = `
    UPDATE users 
    SET activation_token = $1, activation_expires_at = $2 
    WHERE id = $3
  `;
  const result = await client.query(query, [token, expires, id]);
  return result.rowCount;
};

export const updateUserPasswordToken = async (
  client: DbClient,
  id: number,
  token: string,
  expires: Date | string,
) => {
  const query = `
    UPDATE users 
    SET reset_password_token = $1, reset_password_expires = $2 
    WHERE id = $3
  `;
  const result = await client.query(query, [token, expires, id]);
  return result.rowCount;
};

export const updateUserAfterVerification = async (
  client: DbClient,
  id: number,
  type: VerificationType,
) => {
  const updateFields =
    type === "account"
      ? "is_activated = TRUE, activation_token = NULL, activation_expires_at = NULL"
      : "reset_password_token = NULL, reset_password_expires = NULL, reset_code = NULL";

  const query = `
    UPDATE users
    SET ${updateFields}
    WHERE id = $1
  `;

  const result = await client.query(query, [id]);
  return result.rowCount;
};

export const updatePassword = async (
  client: DbClient,
  id: number,
  password: string,
) => {
  const query = `
    UPDATE users
    SET password = $1
    WHERE id = $2
  `;
  const result = await client.query(query, [password, id]);
  return result.rowCount;
};

export const updateEmail = async (
  client: DbClient,
  id: number,
  email: string,
) => {
  const query = `
    UPDATE users
    SET email = $1
    WHERE id = $2
  `;
  const result = await client.query(query, [email, id]);
  return result.rowCount;
};
