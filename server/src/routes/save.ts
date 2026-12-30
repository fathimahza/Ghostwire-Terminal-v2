import { Router } from "express";
import { z } from "zod";
import { pool } from "../config/db";
import { authGuard, AuthRequest } from "../middleware/authGuard";

const router = Router();

const saveSchema = z.object({
  state: z.string(),
});

router.get("/", authGuard, async (req: AuthRequest, res) => {
  const { rows } = await pool.query(
    "SELECT last_state, last_active FROM sessions WHERE player_id = $1 ORDER BY last_active DESC LIMIT 1",
    [req.user!.id],
  );
  res.json({
    state: rows[0] ? (rows[0].last_state as string) : null,
    lastActive: rows[0]?.last_active ?? null,
  });
});

router.post("/", authGuard, async (req: AuthRequest, res) => {
  const { state } = saveSchema.parse(req.body);

  await pool.query(
    `INSERT INTO sessions (player_id, username, last_state, last_active)
     VALUES ($1, $2, $3, NOW())
     ON CONFLICT (player_id) DO UPDATE
     SET last_state = EXCLUDED.last_state,
         username = EXCLUDED.username,
         last_active = NOW()`,
    [req.user!.id, req.user!.username, state],
  );

  res.json({ ok: true });
});

export default router;
