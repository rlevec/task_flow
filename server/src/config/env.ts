import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

const optional = (key: string): string | undefined => {
  const value = process.env[key]?.trim();
  return value || undefined;
};

const required = (key: string): string => {
  const value = optional(key);
  if (!value) throw new Error(`Missing required environment variable: ${key}`);
  return value;
};

const port = (key: string, fallback: number): number => {
  const value = optional(key);
  if (!value) return fallback;

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`${key} must be a valid port number.`);
  }
  return parsed;
};

const nodeEnv = optional("NODE_ENV") ?? "development";

export const env = Object.freeze({
  nodeEnv,
  isProduction: nodeEnv === "production",
  port: port("PORT", 6060),
  clientOrigin: optional("CLIENT_ORIGIN") ?? "http://localhost:3000",
  sessionSecret: required("SESSION_SECRET"),
  postgres: {
    host: required("PG_HOST"),
    port: port("PG_PORT", 5432),
    database: required("PG_DATABASE"),
    user: required("PG_USER"),
    password: process.env.PGPASSWORD || undefined,
  },
  smtp: {
    host: optional("SMTP_HOST"),
    port: port("SMTP_PORT", 587),
    secure: optional("SMTP_SECURE") === "true",
    user: optional("SMTP_USER"),
    password: process.env.SMTP_PASSWORD || undefined,
    from: optional("MAIL_FROM"),
  },
});
