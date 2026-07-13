import { Title, Meta } from "react-meta-seo";
import type { ISeoHead } from "../../shared/types/ISeoHead";
import { seoHeadSchema } from "../../shared/schemas/seo";

export function SeoHead(props: ISeoHead) {
	const { title: providedTitle, description: providedDescription } = props;

	const result = seoHeadSchema.safeParse({
		title: providedTitle,
		description: providedDescription,
	});

	if (!result.success) {
		console.error(result.error);
		return (
			<span className="app__error-generic">Error: {result.error.message}</span>
		);
	}

	const { title, description } = result.data;

	return (
		<>
			<Title>{title}</Title>

			<Meta name="description" content={description} />
		</>
	);
}
