import bcrypt from "bcrypt";
import { throwNewError } from "../utils/throwNewError.js";

type Params = {
  password: string;
  saltRounds?: number;
};

export const hashPassword = async ({
  password,
  saltRounds = 10,
}: Params): Promise<string> => {
  if (!password || typeof password !== "string") {
    return throwNewError(400, "Password must be a non-empty string");
  }

  if (saltRounds < 10 || saltRounds > 15) {
    return throwNewError(400, "Salt rounds should be between 10 and 15 for security");
  }

  try {
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
  } catch (error) {
    const err = error as Error;
    console.error("Password hashing error:", err.message);

    if (err.message?.includes("Illegal arguments")) {
      return throwNewError(400, "Invalid password hashing parameters");
    }
    return throwNewError(500, "Failed to hash password due to server error");
  }
};