import { useId, type InputHTMLAttributes } from "react";
import type { FieldInputProps } from "../../shared/types/Component";
import { fieldInputPropsSchema } from "../../shared/schemas/components";
import { RequiredFieldIndicator } from "../ui/RequiredFieldIndicator";

type InputCustomProps = Omit<
	InputHTMLAttributes<HTMLInputElement>,
	keyof FieldInputProps
>;

interface InputProps extends FieldInputProps, InputCustomProps {}

export function Input(props: InputProps) {
	const {
		label,
		id: providedId,
		name: providedName,
		pattern: providedPattern,
		required,
		type,
		...rest
	} = props;

	const result = fieldInputPropsSchema.safeParse({
		label,
		id: providedId,
		name: providedName,
		pattern: providedPattern,
	});

	const fallbackId = useId();

	if (!result.success) {
		console.error(result.error);
		return (
			<span className="app__error-generic">Error: {result.error.message}</span>
		);
	}

	const { id: validatedId, name, pattern: validatedPattern } = result.data;

	const id = validatedId || fallbackId;

	const pattern =
		validatedPattern instanceof RegExp ? validatedPattern.source : undefined;

	return (
		<label className="app__label" htmlFor={id}>
			<span className="app__label-text">
				{label}
				{required && <RequiredFieldIndicator />}:
			</span>

			<input
				type={type || "text"}
				id={id}
				name={name}
				required={required}
				pattern={pattern}
				{...rest}
			/>
		</label>
	);
}
