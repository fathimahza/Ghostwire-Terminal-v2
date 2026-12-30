import dotenv from "dotenv";
dotenv.config();

import { z } from "zod";

const envSchema = z.object({
  PORT: z.string().default("5000"),
  NODE_ENV: z.enum(["development", "staging", "production"]).default("development"),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(16),
  JWT_EXPIRES_IN: z.string().default("7d"),
  CORS_ORIGIN: z.string().default("*"),
  GROQ_API_KEY: z.string().min(1),
  GROQ_API_URL: z.string().url().default("https://api.groq.com/openai/v1"),
  GROQ_MODEL: z.string().default("llama-3.1-8b-instant"),
  OPENROUTER_API_KEY: z.string().optional(),
  OPENROUTER_API_URL: z.string().url().default("https://openrouter.ai/api/v1"),
  OPENROUTER_MODEL: z.string().default("openrouter/free"),
  MISTRAL_API_KEY: z.string().optional(),
  MISTRAL_API_URL: z.string().url().default("https://api.mistral.ai/v1"),
  MISTRAL_MODEL: z.string().default("mistral-tiny"),
});

export const env = envSchema.parse(process.env);
