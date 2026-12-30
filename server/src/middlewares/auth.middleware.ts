import { Request, Response, NextFunction } from "express";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  console.log("req_test", req.session?.user);

  if (!req.session?.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  return next();
};