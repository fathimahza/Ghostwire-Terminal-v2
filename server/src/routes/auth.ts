import { Router } from "express";
import { z } from "zod";
import { pool, query } from "../config/db";
import { authGuard, AuthRequest } from "../middleware/authGuard";
import { errorHandler } from "../middleware/errorHandler";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

const router = Router();

const registerSchema = z.object({
  username: z.string().min(3).max(32),
  email: z.string().email(),
  password: z.string().min(6),
});

router.post("/register", async (req, res, next) => {
  try {
    const { username, email, password } = registerSchema.parse(req.body);

    const existing = await pool.query(
      "SELECT id FROM players WHERE username = $1 OR email = $2",
      [username, email],
    );
    if (existing.rows.length > 0) {
      res.status(409).json({ error: "Username atau email sudah terdaftar" });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      "INSERT INTO players (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username",
      [username, email, passwordHash],
    );

    const user = rows[0] as { id: string; username: string };
    const token = jwt.sign(
      { id: user.id, username: user.username },
      env.JWT_SECRET as import("jsonwebtoken").Secret,
      { expiresIn: env.JWT_EXPIRES_IN as import("jsonwebtoken").SignOptions["expiresIn"] },
    );

    res.status(201).json({
      token,
      user: { id: user.id, username: user.username },
    });
  } catch (err) {
    next(err);
  }
});

const loginSchema = z.object({
  username: z.string(),
  password: z.string(),
});

router.post("/login", async (req, res, next) => {
  try {
    const { username, password } = loginSchema.parse(req.body);
    const { rows } = await pool.query("SELECT * FROM players WHERE username = $1", [
      username,
    ]);
    const user = rows[0] as
      | { id: string; username: string; password_hash: string }
      | undefined;

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      res.status(401).json({ error: "Kredensial tidak valid" });
      return;
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      env.JWT_SECRET as import("jsonwebtoken").Secret,
      { expiresIn: env.JWT_EXPIRES_IN as import("jsonwebtoken").SignOptions["expiresIn"] },
    );

    res.json({
      token,
      user: { id: user.id, username: user.username },
    });
  } catch (err) {
    next(err);
  }
});

router.get("/me", authGuard, async (req: AuthRequest, res) => {
  const { rows } = await pool.query(
    "SELECT id, username FROM players WHERE id = $1",
    [req.user!.id],
  );
  const user = rows[0] as { id: string; username: string } | undefined;
  if (!user) {
    res.status(404).json({ error: "Pengguna tidak ditemukan" });
    return;
  }
  res.json({ user });
});

router.use(errorHandler);

export default router;
