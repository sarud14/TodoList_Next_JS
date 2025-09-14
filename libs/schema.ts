import { z } from "zod";

export const todoInputSchema = z.object({
  title: z.string().min(1, "Title need at least 1 character"),
  status: z.enum(
    ["completed", "pending"],
    "Status must be completed or pending"
  ),
});
