import { Request, Response, NextFunction } from "express";

const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 60 * 1000;
const MAX_HITS = 60;

export const rateLimit = (_req: Request, res: Response, next: NextFunction): void => {
  const key = "global";
  const now = Date.now();
  const record = hits.get(key);

  if (!record || now > record.reset) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    next();
    return;
  }

  if (record.count >= MAX_HITS) {
    res.status(429).json({ error: "Too many requests" });
    return;
  }

  record.count += 1;
  next();
};
