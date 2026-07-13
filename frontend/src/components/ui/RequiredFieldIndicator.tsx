import type { HTMLAttributes } from "react";
import type { FieldAbbrProps } from "../../shared/types/Component";
import { fieldAbbrPropsSchema } from "../../shared/schemas/components";
import { Asterisk } from "lucide-react";

type AbbrCustomProps = Omit<HTMLAttributes<HTMLElement>, keyof FieldAbbrProps>;

interface AbbrProps extends FieldAbbrProps, AbbrCustomProps {}

export function RequiredFieldIndicator(props: AbbrProps) {
	const { title, ...rest } = props;

	const result = fieldAbbrPropsSchema.safeParse({ title });

	if (!result.success) {
		console.error(result.error);
		return (
			<span className="app__error-generic">Erro: {result.error.message}</span>
		);
	}

	return (
		<abbr title={title ? title : "Obrigatório"} aria-hidden="true" {...rest}>
			(<Asterisk size={16}/>)
		</abbr>
	);
}
