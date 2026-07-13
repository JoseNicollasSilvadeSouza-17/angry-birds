import z from "zod";

const seoHeadSchema = z.object({
	title: z
		.string()
		.trim()
		.min(2, "The title must be at least 2 characters long"),
	description: z
		.string()
		.trim()
		.min(2, "The description must be at least 2 characters"),
});

export { seoHeadSchema };
