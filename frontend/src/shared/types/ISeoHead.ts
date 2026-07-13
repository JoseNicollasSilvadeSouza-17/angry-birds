import type z from "zod";
import type { seoHeadSchema } from "../schemas/seo";

export type ISeoHead = z.infer<typeof seoHeadSchema>;
