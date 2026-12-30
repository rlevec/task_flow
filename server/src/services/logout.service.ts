import { Request, Response } from "express";
import { throwNewError } from "../utils/throwNewError.js";

type Params = {
  req: Request;
  res: Response;
};

export const logout = async ({ req, res }: Params) => {
  if (!req.session || !req.session.user) {
    return throwNewError(401, "Unauthorized");
  }

  return new Promise<{ error: boolean; status: number; message: string }>(
    (resolve, reject) => {
      req.session.destroy((err) => {
        if (err) {
          console.error("Session destruction error:", err);
          return reject(
            throwNewError(500, "Logout failed due to server error")
          );
        }


        res.clearCookie("connect.sid", {
          path: "/",
          httpOnly: true,
          secure: false,
          sameSite: "lax",
        });

        resolve({
          error: false,
          status: 200,
          message: "Logged out successfully",
        });
      });
    }
  );
};