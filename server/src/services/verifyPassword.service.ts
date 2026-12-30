import bcrypt from "bcrypt";
import { throwNewError } from "../utils/throwNewError.js";

type Params = {
  password: string;
  hashedPassword: string;
};

export const verifyPassword = async ({
  password = "",
  hashedPassword = "",
}: Params): Promise<boolean> => {
  if (!password || typeof password !== "string" || password.trim().length === 0) {
    return throwNewError(400, "Password must be a non-empty string");
  }

  if (
    !hashedPassword ||
    typeof hashedPassword !== "string" ||
    hashedPassword.trim().length === 0
  ) {
    return throwNewError(400, "Hashed password is required for verification");
  }

  if (
    !hashedPassword.startsWith("$2b$") &&
    !hashedPassword.startsWith("$2a$") &&
    !hashedPassword.startsWith("$2y$")
  ) {
    return throwNewError(400, "Invalid hash format");
  }

  try {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
  } catch (error) {
    const err = error as Error;
    console.error("Password verification error:", err.message);

    if (err.message?.includes("Illegal arguments")) {
      return throwNewError(400, "Invalid password or hash format");
    }

    return throwNewError(500, "Failed to verify password due to server error");
  }
};