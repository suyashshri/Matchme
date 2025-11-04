import type { NextFunction, Request, Response } from "express";

export const authenticateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  next();
};
