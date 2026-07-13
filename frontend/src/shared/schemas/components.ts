import z from "zod";
import { CAMEL_CASE_REGEX } from "../../utils/regexp";

const fieldIdSchema = z
	.string()
	.trim()
	.min(2, "Invalid Component ID!")
	.regex(CAMEL_CASE_REGEX, "Component ID naming is not camelCase!")
	.brand<"ComponentId">();

const fieldNameSchema = z
	.string()
	.trim()
	.regex(CAMEL_CASE_REGEX, "Name is not camelCase!");

const fieldLabelSchema = z.string().trim().min(2, "Invalid text label!");

const fieldTitleSchema = z.string().trim().min(2, "Invalid title!");

const fieldPatternSchema = z
	.instanceof(RegExp, {
		error: "Invalid expression RegExp!",
	})
	.optional();

const fieldInputPropsSchema = z.object({
	id: fieldIdSchema,
	name: fieldNameSchema,
	label: fieldLabelSchema,
	pattern: fieldPatternSchema,
});

const fieldAbbrPropsSchema = z.object({
	title: fieldTitleSchema.optional(),
});

export {
	fieldIdSchema,
	fieldNameSchema,
	fieldLabelSchema,
	fieldTitleSchema,
	fieldPatternSchema,
	fieldInputPropsSchema,
	fieldAbbrPropsSchema,
};
