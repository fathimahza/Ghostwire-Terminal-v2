import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export interface AppError extends Error {
  status?: number;
}

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof ZodError) {
    res.status(400).json({ error: "Validation error", issues: err.flatten() });
    return;
  }

  if (err instanceof Error && (err as AppError).status) {
    res.status((err as AppError).status!).json({ error: err.message });
    return;
  }

  res.status(500).json({ error: err instanceof Error ? err.message : "Internal server error" });
};
