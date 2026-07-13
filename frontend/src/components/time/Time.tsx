import type { TimeHTMLAttributes } from "react";
import { currentYear } from "../../utils/date";

interface TimeProps extends TimeHTMLAttributes<HTMLTimeElement> {}

export function Time(props: TimeProps) {
	return (
		<time dateTime={currentYear} {...props}>
			{currentYear}
		</time>
	);
}
