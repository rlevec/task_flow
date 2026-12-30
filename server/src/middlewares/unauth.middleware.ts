import { Request, Response, NextFunction } from "express";


export const unauthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (req.session?.user) {
    return res.status(403).json({ message: "Forbidden" });
  }

  return next();
};