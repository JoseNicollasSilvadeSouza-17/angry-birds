import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	children: ReactNode;
}

export function Button(props: ButtonProps) {
	const { type, children, ...rest } = props;


	return (
		<button type={type || "button"} {...rest}>
			{children}
		</button>
	);
}
