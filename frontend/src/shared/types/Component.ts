import z from "zod";
import type {
	fieldAbbrPropsSchema,
	fieldInputPropsSchema,
} from "../schemas/components";

export type FieldInputProps = z.infer<typeof fieldInputPropsSchema>;

export type FieldAbbrProps = z.infer<typeof fieldAbbrPropsSchema>;
