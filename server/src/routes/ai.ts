import { Router } from "express";
import { z } from "zod";
import { authGuard } from "../middleware/authGuard";
import { aiRouter } from "../services/aiRouter";

const router = Router();

const chatSchema = z.object({
  message: z.string().min(1).max(4000),
  mission: z.number().int().positive().optional(),
  step: z.number().int().nonnegative().optional(),
  currentFile: z.string().optional(),
});

router.post("/chat", authGuard, async (req, res) => {
  const { message, mission, step, currentFile } = chatSchema.parse(req.body);

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");

  try {
    const stream = aiRouter.streamCompletion(message, {
      mission,
      step,
      currentFile,
    });

    for await (const chunk of stream) {
      res.write(`data: ${JSON.stringify({ type: "token", content: chunk })}\n\n`);
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (err) {
    const message = err instanceof Error ? err.message : "AI gagal merespons";
    res.write(`data: ${JSON.stringify({ type: "error", error: message })}\n\n`);
    res.end();
  }
});

export default router;
