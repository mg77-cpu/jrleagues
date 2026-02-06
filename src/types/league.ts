import { z } from "zod";

export const leagueSchema = z.object({
  name: z.string().min(2),
  season: z.string().min(4),
  ageGroup: z.string().min(1),
});

export type LeagueInput = z.infer<typeof leagueSchema>;
